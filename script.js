let cloudData = {
    aws: { vm: 0, storage: 0, db: 0, cost: 0 },
    azure: { vm: 0, storage: 0, db: 0, cost: 0 },
    gcp: { vm: 0, storage: 0, db: 0, cost: 0 }
};

function updateUI(cloud) {
    document.getElementById(`${cloud}-vm`).innerText = cloudData[cloud].vm;
    document.getElementById(`${cloud}-storage`).innerText = cloudData[cloud].storage;
    document.getElementById(`${cloud}-db`).innerText = cloudData[cloud].db;
    document.getElementById(`${cloud}-cost`).innerText = cloudData[cloud].cost;
}

function logAction(action) {
    let log = document.createElement("li");
    log.innerText = action;
    log.style.animation = "fadeIn 0.5s ease";
    document.getElementById("logs").appendChild(log);
}

function startVM(cloud) {
    cloudData[cloud].vm++;
    cloudData[cloud].cost += 50;
    updateUI(cloud);
    logAction(`${cloud.toUpperCase()} VM Started`);
}

function stopVM(cloud) {
    if (cloudData[cloud].vm > 0) {
        cloudData[cloud].vm--;
        cloudData[cloud].cost -= 50;
        updateUI(cloud);
        logAction(`${cloud.toUpperCase()} VM Stopped`);
    }
}

function addStorage(cloud) {
    cloudData[cloud].storage += 10;
    cloudData[cloud].cost += 10;
    updateUI(cloud);
    logAction(`${cloud.toUpperCase()} Storage Added`);
}

function addDB(cloud) {
    cloudData[cloud].db++;
    cloudData[cloud].cost += 30;
    updateUI(cloud);
    logAction(`${cloud.toUpperCase()} Database Added`);
}

function compare() {
    let result = "";
    for (let cloud in cloudData) {
        result += `${cloud.toUpperCase()} ₹${cloudData[cloud].cost} | `;
    }
    document.getElementById("comparison").innerText = result;
}