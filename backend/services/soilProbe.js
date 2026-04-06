module.exports = {
  async readSoil(id) {
    return {
      id: id,
      moisture: Math.floor(Math.random() * 100),
    };
  },
};
