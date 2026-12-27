const incidents = [
    { id: 1, system: "Cards", severity: "critical", resolved: false },
    { id: 2, system: "Payments", severity: "high", resolved: true },
    { id: 3, system: "Cards", severity: "high", resolved: false },
    { id: 4, system: "Login", severity: "low", resolved: false },
    { id: 5, system: "Payments", severity: "critical", resolved: false },
    { id: 6, system: "Cards", severity: "critical", resolved: true },
    { id: 7, system: "Login", severity: "high", resolved: false }
];

const getPendingIncidents = incidents => {
    const pedingIncidents = incidents.filter(incident => !incident.resolved && (incident.severity === "critical" || incident.severity === "high"));
    const listSystems = [...new Set(pedingIncidents.map(pedingIncident => pedingIncident.system))];
    
    let result = {};
    for (const system of listSystems) {
        const nameSystem = system;
        result[nameSystem] = pedingIncidents.filter(pedingIncident => pedingIncident.system === system).length;
    }

    return result;
};

console.log(getPendingIncidents(incidents));
