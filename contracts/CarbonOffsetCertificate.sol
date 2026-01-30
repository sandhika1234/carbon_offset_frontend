// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CarbonOffsetCertificate {
    address public issuer;

    struct Certificate {
        bytes32 vcHash;
        uint256 issuedAt;
        bool exists;
    }

    mapping(bytes32 => Certificate) private certificates;

    event CertificateIssued(bytes32 vcHash, uint256 issuedAt);

    modifier onlyIssuer() {
        require(msg.sender == issuer, "Not authorized issuer");
        _;
    }

    constructor() {
        issuer = msg.sender;
    }

    function issueCertificate(bytes32 vcHash) external onlyIssuer {
        require(!certificates[vcHash].exists, "Certificate already exists");

        certificates[vcHash] = Certificate({
            vcHash: vcHash,
            issuedAt: block.timestamp,
            exists: true
        });

        emit CertificateIssued(vcHash, block.timestamp);
    }

    function verifyCertificate(bytes32 vcHash) external view returns (bool, uint256) {
        if (certificates[vcHash].exists) {
            return (true, certificates[vcHash].issuedAt);
        }
        return (false, 0);
    }
}
