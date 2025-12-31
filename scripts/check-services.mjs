const targets = [
  { name: "json-server", url: "http://localhost:4000/products" },
  { name: "next", url: "http://localhost:3000" },
];

const run = async () => {
  const checks = targets.map(async (target) => {
    const response = await fetch(target.url);
    if (!response.ok) {
      throw new Error(`${target.name} unavailable: ${response.status}`);
    }
    return target.name;
  });

  await Promise.all(checks);
  console.log("Services are running");
};

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
