
function analyzeImpact(services, failedServiceId) {
  const failedService = services.find(
    (service) => service.id === failedServiceId
  );

  if (!failedService) {
    throw new Error("Failed service not found");
  }

  const directlyAffected = [];
  const indirectlyAffected = [];

  const visited = new Set([failedServiceId]);
  const queue = [{ id: failedServiceId, depth: 0 }];

  while (queue.length > 0) {
    const current = queue.shift();

    const dependents = services.filter((service) =>
      service.dependsOn.includes(current.id)
    );

    for (const dependent of dependents) {
      if (visited.has(dependent.id)) {
        continue;
      }

      visited.add(dependent.id);

      if (current.depth === 0) {
        directlyAffected.push(dependent);
      } else {
        indirectlyAffected.push(dependent);
      }

      queue.push({
        id: dependent.id,
        depth: current.depth + 1,
      });
    }
  }

  return {
    failedService,
    directlyAffected,
    indirectlyAffected,
  };
}

module.exports = analyzeImpact;
