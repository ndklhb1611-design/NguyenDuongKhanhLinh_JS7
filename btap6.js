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
        if (!positions.includes(pos)) positions.push(pos);
    }
    return positions;
}

function findPlayersWithLongestName() {
    let longest = "";
    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];
        if (name.length > longest.length) longest = name;
    }
    return longest;
}

function getShortestPlayerName() {
    let shortest = players[0].split("-")[1];
    for (let i = 1; i < players.length; i++) {
        let name = players[i].split("-")[1];
        if (name.length < shortest.length) shortest = name;
    }
    return shortest;
}

function countPlayersStartingWithLetter(letter) {
    let count = 0;
    let l = letter.toLowerCase();
    for (let i = 0; i < players.length; i++) {
        if (players[i].split("-")[1].toLowerCase().startsWith(l)) count++;
    }
    return count;
}

function countPlayersWithPositionLengthGreaterThan(length) {
    let count = 0;
    for (let i = 0; i < players.length; i++) {
        if (players[i].split("-")[2].length > length) count++;
    }
    return count;
}

printTeamRoster();
console.log("Thống kê vị trí:", countPlayerByPostion(players));
console.log("Có thủ môn không:", hasGoalkeeper());
console.log("Mảng vị trí duy nhất:", getAllPositions());
console.log("Tên dài nhất:", findPlayersWithLongestName());
console.log("Tên ngắn nhất:", getShortestPlayerName());
console.log("Số cầu thủ bắt đầu bằng 'N':", countPlayersStartingWithLetter("N"));
console.log("Vị trí có độ dài > 7 ký tự:", countPlayersWithPositionLengthGreaterThan(7));