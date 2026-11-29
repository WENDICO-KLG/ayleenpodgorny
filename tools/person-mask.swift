// Personen-Freisteller im VOLLEN Bildausschnitt (gleiche Grösse/Position wie das Original),
// damit Hintergrundfoto und Freisteller im Hero exakt deckungsgleich übereinanderliegen.
// Gleiche Technik wie `freistellen.swift person` (Apple Vision Personen-Segmentierung "accurate",
// Maske kantenerhaltend hochgerechnet), aber ohne Zuschnitt. Läuft auch mit älteren SDKs (macOS 12+).
//
//   swiftc -O tools/person-mask.swift -o /tmp/person-mask
//   /tmp/person-mask <bild> <ausgabe.png>
import AppKit
import CoreImage
import Vision

let args = CommandLine.arguments
func fail(_ msg: String) -> Never { FileHandle.standardError.write((msg + "\n").data(using: .utf8)!); exit(1) }
guard args.count >= 3 else { fail("Usage: person-mask <bild> <ausgabe.png>") }
let srgb = CGColorSpace(name: CGColorSpace.sRGB)!
let ctx = CIContext(options: [.workingColorSpace: srgb])
guard let img = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else { fail("Bild nicht lesbar") }
let req = VNGeneratePersonSegmentationRequest()
req.qualityLevel = .accurate
req.outputPixelFormat = kCVPixelFormatType_OneComponent8
do { try VNImageRequestHandler(ciImage: img).perform([req]) } catch { fail("Vision fehlgeschlagen: \(error)") }
guard let buf = req.results?.first?.pixelBuffer else { fail("Keine Person gefunden") }
let e = img.extent
let raw = CIImage(cvPixelBuffer: buf)
let small = raw.applyingFilter("CIColorMatrix", parameters: [
    "inputRVector": CIVector(x: 1, y: 0, z: 0, w: 0), "inputGVector": CIVector(x: 1, y: 0, z: 0, w: 0),
    "inputBVector": CIVector(x: 1, y: 0, z: 0, w: 0), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 0),
    "inputBiasVector": CIVector(x: 0, y: 0, z: 0, w: 1)]).cropped(to: raw.extent)
let mask = img.applyingFilter("CIEdgePreserveUpsampleFilter", parameters: [
    "inputSmallImage": small, "inputSpatialSigma": 3.0, "inputLumaSigma": 0.12]).cropped(to: e)
let cut = img.applyingFilter("CIBlendWithMask", parameters: [
    "inputBackgroundImage": CIImage(color: .clear).cropped(to: e), "inputMaskImage": mask]).cropped(to: e)
do { try ctx.writePNGRepresentation(of: cut, to: URL(fileURLWithPath: args[2]), format: .RGBA8, colorSpace: srgb) }
catch { fail("PNG schreiben fehlgeschlagen: \(error)") }
print("\(args[2]) \(Int(e.width))x\(Int(e.height))")
