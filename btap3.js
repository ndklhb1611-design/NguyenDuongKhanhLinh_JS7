let players = [];

const positionMap = {
    1: "Thủ môn",
    2: "Hậu vệ",
    3: "Tiền vệ",
    4: "Tiền đạo"
};

function pushPlayer(id, name, position) {
    let playerString = `${id}-${name}-${position}`;
    players.push(playerString);
}

function printTeamRoster() {
    console.log(`\nĐội bóng hiện tại (${players.length} cầu thủ):`);
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let id = parts[0];
        let name = parts[1];
        let pos = parts[2];
        console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${pos}`);
    }
}

let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));
while (isNaN(n) || n <= 0) {
    n = parseInt(prompt("Vui lòng nhập một số nguyên dương:"));
}

for (let i = 0; i < n; i++) {
    let id;
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt(`Nhập mã cầu thủ thứ ${i + 1}:`);
        for (let j = 0; j < players.length; j++) {
            if (players[j].split("-")[0] === id) {
                isDuplicate = true;
                alert("Mã cầu thủ đã tồn tại!");
                break;
            }
        }
    } while (isDuplicate || !id);

    let name;
    do {
        name = prompt(`Nhập tên cầu thủ cho mã ${id}:`);
    } while (!name);

    let posChoice;
    do {
        posChoice = parseInt(prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"));
    } while (!positionMap[posChoice]);

    pushPlayer(id, name, positionMap[posChoice]);
}

printTeamRoster();