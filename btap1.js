let playerIds = [];
let playerPositions = [];

const positionMap = {
    1: "Thủ môn",
    2: "Hậu vệ",
    3: "Tiền vệ",
    4: "Tiền đạo"
};

let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

while (isNaN(n) || n <= 0) {
    n = parseInt(prompt("Vui lòng nhập một số nguyên dương:"));
}

for (let i = 0; i < n; i++) {
    let id;
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt(`Mã cầu thủ ${i + 1}:`);
        for (let j = 0; j < playerIds.length; j++) {
            if (playerIds[j] === id) {
                isDuplicate = true;
                alert("Mã cầu thủ đã tồn tại! Vui lòng nhập mã khác.");
                break;
            }
        }
    } while (isDuplicate);
    
    let posChoice;
    do {
        posChoice = parseInt(prompt(`Vị trí của ${id} (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):`));
    } while (!positionMap[posChoice]);

    playerIds.push(id);
    playerPositions.push(positionMap[posChoice]);
}

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}

function findPlayersByPosition(positionName) {
    let indices = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === positionName) {
            indices.push(i);
        }
    }
    return indices;
}

let searchChoice = parseInt(prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"));
let searchPositionName = positionMap[searchChoice];

printTeamRoster();

if (searchPositionName) {
    let resultIndices = findPlayersByPosition(searchPositionName);
    console.log(`Số cầu thủ ở vị trí ${searchPositionName}: ${resultIndices.length}`);
    console.log(`Các chỉ số cầu thủ ở vị trí ${searchPositionName}: ${resultIndices.join(", ")}`);
}