// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
  constructor(name, position, jerseyNumber) {
    this.name = name;
    this.position = position;
    this.jerseyNumber = jerseyNumber;
  }
}

class Team {
  constructor(name) {
    this.name = name;
    this._starters = [];
    this._bench = [];
  }

  getStarters() {
    return this._starters;
  }

  getBench() {
    return this._bench;
  }

  addBenchPlayer(player) {
    this._bench.push(player);
  }

  getPlayerCount() {
    return this._starters.length + this._bench.length;
  }

  moveToBench(name) {
    const index = this._starters.findIndex(
      player => player.name === name
    );

    if (index === -1) return false;

    const player = this._starters.splice(index, 1)[0];
    this._bench.push(player);
    return true;
  }

  moveToStarters(name) {
    const index = this._bench.findIndex(
      player => player.name === name
    );

    if (index === -1) return false;

    const player = this._bench.splice(index, 1)[0];
    this._starters.push(player);
    return true;
  }
}

module.exports = { Player, Team };

