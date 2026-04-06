module.exports = {
  async listDevices() {
    return {
      devices_available: {
        dev_1: {
          id: "01",
          local: "bedroom",
          status: "paired",
        },
      },
    };
  },

  async searchDevices() {
    return {
      devices_available: {
        dev_1: {
          id: "01",
          local: "bedroom",
        },
        dev_2: {
          id: "02",
          local: "kitchen",
        },
      },
    };
  },

  async checkDevice(id) {
    return {
      status: "online",
    };
  },

  async pairDevice(device) {
    return {
      status: "paired",
    };
  },
};
