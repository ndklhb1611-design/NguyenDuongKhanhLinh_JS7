let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function printTeamRoster() {
    console.log("STT | Mã | Tên | Vị trí");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(`${i + 1} | ${parts[0]} | ${parts[1]} | ${parts[2]}`);
    }
}

function countPlayerByPostion(playersList) {
    let counts = {};
    for (let i = 0; i < playersList.length; i++) {
        let pos = playersList[i].split("-")[2];
        counts[pos] = (counts[pos] || 0) + 1;
    }
    return counts;
}

function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        if (players[i].split("-")[2] === "Thủ môn") return true;
    }
    return false;
}

function getAllPositions() {
    let positions = [];
    for (let i = 0; i < players.length; i++) {
        let pos = players[i].split("-")[2];
        if (!positions.includes(pos)) {
            positions.push(pos);
        }
    }
    return positions;
}

function findPlayersWithLongestName() {
    let longestName = "";
    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];
        if (name.length > longestName.length) {
            longestName = name;
        }
    }
    return longestName;
}

function countPlayersStartingWithLetter(letter) {
    let count = 0;
    let searchLetter = letter.toLowerCase();
    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];
        if (name.toLowerCase().startsWith(searchLetter)) {
            count++;
        }
    }
    return count;
}

printTeamRoster();
console.log("Thống kê vị trí:", countPlayerByPostion(players));
console.log("Có thủ môn không:", hasGoalkeeper());
console.log("Các vị trí duy nhất:", getAllPositions());
console.log("Tên dài nhất:", findPlayersWithLongestName());
console.log("Số cầu thủ bắt đầu bằng chữ 'N':", countPlayersStartingWithLetter("N"));