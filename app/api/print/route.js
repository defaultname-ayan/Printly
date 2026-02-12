import FormData from "form-data"

export async function POST(req) {
  try {
    // 1. Read incoming form data (from browser)
    const incomingFormData = await req.formData()
    const file = incomingFormData.get("file")

    if (!file) {
      return new Response(
        JSON.stringify({ error: "No file uploaded" }),
        { status: 400 }
      )
    }

    // 2. Convert file to raw bytes
    const buffer = Buffer.from(await file.arrayBuffer())

    // 3. Create NEW form data (for Raspberry Pi)
    const fd = new FormData()
    fd.append("file", buffer, file.name)

    // 4. Send to Raspberry Pi
    await fetch(`http://${process.env.PI_IP}:5000/print`, {
      method: "POST",
      body: fd
    })

    return Response.json({ success: true })
  } catch (error) {
    console.error("Print error:", error)
    return new Response(
      JSON.stringify({ success: false }),
      { status: 500 }
    )
  }
}
