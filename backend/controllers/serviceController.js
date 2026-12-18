
const mongoose = require("mongoose");
const Service = require("../models/Service");
const analyzeImpact = require("../services/impactAnalysis");

// GET all services
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find().populate("dependsOn", "name");
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE a service

exports.createService = async (req, res) => {
  try {
    const { name, description = "" } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Service name is required",
      });
    }

    if (name.trim().length > 60) {
      return res.status(400).json({
        message: "Service name cannot exceed 60 characters",
      });
    }

    if (typeof description !== "string") {
      return res.status(400).json({
        message: "Description must be a string",
      });
    }

    if (description.length > 250) {
      return res.status(400).json({
        message: "Description cannot exceed 250 characters",
      });
    }

    const service = await Service.create({
      name: name.trim(),
      description: description.trim(),
    });

    res.status(201).json(service);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Service name already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Internal server error" });
  }
};


// DELETE a service
exports.deleteService = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
  return res.status(400).json({
    message: "Invalid service ID",
  });
}
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Remove this service from other services' dependencies
    await Service.updateMany(
      { dependsOn: service._id },
      { $pull: { dependsOn: service._id } }
    );

    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ADD a dependency
exports.addDependency = async (req, res) => {
  try {
    const { id, dependencyId } = req.params;

    if (
      !mongoose.isValidObjectId(id) ||
      !mongoose.isValidObjectId(dependencyId)
    ) {
      return res.status(400).json({ message: "Invalid service ID" });
    }

    if (id === dependencyId) {
      return res.status(400).json({ message: "A service cannot depend on itself" });
    }

    const service = await Service.findById(id);
    const dependency = await Service.findById(dependencyId);

    if (!service || !dependency) {
      return res.status(404).json({ message: "Service not found" });
    }

    if (service.dependsOn.some((item) => item.toString() === dependencyId)) {
      return res.status(409).json({ message: "Dependency already exists" });
    }

    // Check whether this dependency would create a cycle.
    const visited = new Set();

    async function reachesTarget(currentId) {
      if (currentId === id) return true;
      if (visited.has(currentId)) return false;

      visited.add(currentId);

      const current = await Service.findById(currentId).select("dependsOn");
      if (!current) return false;

      for (const nextId of current.dependsOn) {
        if (await reachesTarget(nextId.toString())) return true;
      }

      return false;
    }

    if (await reachesTarget(dependencyId)) {
      return res.status(400).json({
        message: "This dependency would create a circular dependency",
      });
    }

    service.dependsOn.push(dependency._id);
    await service.save();

    res.json(await service.populate("dependsOn", "name"));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ANALYZE impact of a failed service
exports.getImpact = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid service ID" });
    }

    const records = await Service.find().lean();

    const services = records.map((service) => ({
      id: service._id.toString(),
      name: service.name,
      description: service.description,
      dependsOn: service.dependsOn.map((item) => item.toString()),
    }));

    const result = analyzeImpact(services, id);

    res.json(result);
  } catch (error) {
    const status = error.message === "Failed service not found" ? 404 : 500;
    res.status(status).json({ message: error.message });
  }
};
