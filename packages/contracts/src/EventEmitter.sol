// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EventEmitter {
  event RequestResolution(bytes32 indexed marketId, bytes32 promptHash, address requester);
  function requestResolution(bytes32 marketId, bytes32 promptHash) external {
    emit RequestResolution(marketId, promptHash, msg.sender);
  }
}
