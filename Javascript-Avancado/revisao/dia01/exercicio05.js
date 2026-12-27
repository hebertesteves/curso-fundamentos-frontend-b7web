const matches = [
    {
        id: 1,
        players: [
            { name: "Hebert", goals: 3 },
            { name: "Lucas", goals: 2 },
            { name: "Pedro", goals: 1 }
        ]
    },
    {
        id: 2,
        players: [
            { name: "Hebert", goals: 2 },
            { name: "Lucas", goals: 4 },
            { name: "Pedro", goals: 0 }
        ]
    },
    {
        id: 3,
        players: [
            { name: "Hebert", goals: 4 },
            { name: "Lucas", goals: 1 },
            { name: "Marcos", goals: 3 }
        ]
    }
];

const generateRanking = matches => {
    let totalMatches = [];

    for (const match of matches) {
        totalMatches.push(...match.players);
    }

    const listNamesPlayers = [...new Set(totalMatches.map(totalMatch => totalMatch.name))];

    const result = [];
    for (const namePlayer of listNamesPlayers) {
        const listMatchPlayer = totalMatches.filter(player => namePlayer === player.name);

        const goals = listMatchPlayer.reduce((total, player) => total + player.goals, 0);
        const matchesPlayer = listMatchPlayer.length;
        const average = Number((goals / matchesPlayer).toFixed(2));

        result.push({name: namePlayer, goals, matches: matchesPlayer, average})
    }

    result.sort((player1, player2) => player2.goals - player1.goals);

    return result;
};

console.log(generateRanking(matches));
