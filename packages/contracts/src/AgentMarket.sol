// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AgentMarket {
  struct Market { bool settled; uint8 outcome; string evidenceURI; }
  mapping(bytes32 => Market) public markets;
  event Settled(bytes32 indexed marketId, uint8 outcome, string evidenceURI);

  function settle(bytes32 marketId, uint8 outcome, string calldata evidenceURI) external {
    Market storage m = markets[marketId];
    require(!m.settled, "already settled");
    m.settled = true;
    m.outcome = outcome;
    m.evidenceURI = evidenceURI;
    emit Settled(marketId, outcome, evidenceURI);
  }
}
