const { pool, getAllProjects } = require("./db");

async function main() {
  try {
    const projects = await getAllProjects();
    console.log(`Fetched ${projects.length} projects:`);
    console.log(projects);
  } catch (err) {
    console.error("Database error:", err.message);
  } finally {
    await pool.end(); // close the connection
  }
}

main();