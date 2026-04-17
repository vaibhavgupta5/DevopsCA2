import "./index.js"

async function testHealth() {
  await new Promise(resolve => setTimeout(resolve, 500)); // Wait for server
  try {
    const res = await fetch("http://localhost:3000/health")
    const text = await res.text()
    if (text === "API is active") {
      console.log("Health check passed")
      process.exit(0)
    } else {
      console.error("Health check failed: " + text)
      process.exit(1)
    }
  } catch (err) {
    console.error("Health check failed: " + err.message)
    process.exit(1)
  }
}

testHealth()