// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
contract MNMToken is ERC20 {
    constructor(uint256 initialSupply) ERC20('MusicNMe Token', 'MNM') {
        _mint(msg.sender, initialSupply);
    }
    function mintTo(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
