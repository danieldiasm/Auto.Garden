let waterPumpStatus = false;

// The methods bellow are all returning dummy values

module.exports = {
  async getPumpStatus(id) {
    return {
      id: id,
      status: waterPumpStatus,
    };
  },

  async activatePump(id) {
    return {
      id: id,
      action: "activate pump",
      result: success,
      status: true,
    };
  },

  async deactivatePump(id) {
    return {
      id: id,
      action: "deactivate pump",
      result: success,
      status: true,
    };
  },
};
