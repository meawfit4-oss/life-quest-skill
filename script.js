
const missions = {
  psychology: {
    title: "Psychology",
    scenario: "เพื่อนร่วมชั้นคนหนึ่งเงียบผิดปกติ ทั้งที่ปกติเขาเป็นคนพูดเก่ง คุณคิดว่าควรทำอย่างไร?",
    choices: [
      {
        text: "ถามเขาตรง ๆ ว่าเกิดอะไรขึ้น",
        feedback: "แสดงความใส่ใจ แต่ควรถามโดยไม่กดดัน และให้เขาเลือกว่าจะเล่าหรือไม่"
      },
      {
        text: "สังเกตพฤติกรรมก่อน แล้วค่อยหาโอกาสพูดคุย",
        feedback: "ช่วยให้คุณไม่ด่วนสรุปจากพฤติกรรมเพียงครั้งเดียว และคำนึงถึงบริบท"
      },
      {
        text: "คิดว่าเขาคงไม่อยากคุย จึงไม่เข้าไปยุ่ง",
        feedback: "การเคารพพื้นที่ส่วนตัวเป็นเรื่องดี แต่ยังสามารถแสดงความห่วงใยได้อย่างเหมาะสม"
      }
    ]
  },

  social: {
    title: "Social Intelligence",
    scenario: "คุณอยู่ในกลุ่มเพื่อนที่กำลังพูดคุยกัน แต่มีเพื่อนคนหนึ่งพูดแทรกคุณหลายครั้ง คุณจะรับมืออย่างไร?",
    choices: [
      {
        text: "พูดเสียงดังขึ้นเพื่อให้ตัวเองได้พูด",
        feedback: "คุณกำลังรักษาพื้นที่ในการสนทนา แต่การเพิ่มเสียงอาจทำให้เกิดการแข่งขันกันพูด"
      },
      {
        text: "พูดอย่างสุภาพว่า ขอพูดให้จบก่อนนะ",
        feedback: "เป็นการสื่อสารตรงไปตรงมาและรักษาขอบเขตของตัวเอง"
      },
      {
        text: "หยุดพูดและปล่อยให้เพื่อนพูดต่อ",
        feedback: "ช่วยลดความขัดแย้งในระยะสั้น แต่หากเกิดซ้ำ คุณอาจไม่ได้แสดงความต้องการของตัวเอง"
      }
    ]
  },

  thinking: {
    title: "Critical Thinking",
    scenario: "มีเพื่อนบอกว่าพรุ่งนี้ต้องส่งเอกสารที่สำนักงาน แต่คุณได้รับข้อมูลอีกอย่างจากรุ่นพี่ คุณควรทำอย่างไร?",
    choices: [
      {
        text: "เชื่อเพื่อน เพราะเป็นคนที่บอกคุณก่อน",
        feedback: "การได้รับข้อมูลก่อน ไม่ได้หมายความว่าข้อมูลนั้นถูกต้อง"
      },
      {
        text: "ตรวจสอบประกาศหรือสอบถามสำนักงานโดยตรง",
        feedback: "เป็นการตรวจสอบกับแหล่งข้อมูลที่เกี่ยวข้องโดยตรง จึงช่วยลดความเสี่ยงจากข้อมูลผิด"
      },
      {
        text: "ถามเพื่อนหลายคนแล้วเลือกข้อมูลที่คนส่วนใหญ่เห็นด้วย",
        feedback: "การถามหลายคนช่วยเพิ่มข้อมูล แต่เสียงส่วนใหญ่ไม่ได้รับประกันความถูกต้อง"
      }
    ]
  },

  decision: {
    title: "Decision Making",
    scenario: "คุณมีงานสำคัญสองอย่างที่ต้องทำในวันนี้ แต่มีเวลาเหลือจำกัด คุณจะตัดสินใจอย่างไร?",
    choices: [
      {
        text: "ทำงานที่ง่ายที่สุดก่อน",
        feedback: "ช่วยสร้างความคืบหน้าได้เร็ว แต่ควรพิจารณาความสำคัญและกำหนดส่งด้วย"
      },
      {
        text: "ประเมินกำหนดส่ง ความสำคัญ และเวลาที่ต้องใช้ของแต่ละงาน",
        feedback: "เป็นการตัดสินใจโดยใช้ข้อมูลและข้อจำกัดจริง"
      },
      {
        text: "ทำทั้งสองอย่างสลับกันไปมา",
        feedback: "อาจทำให้รู้สึกว่ากำลังคืบหน้าทั้งคู่ แต่การสลับงานบ่อยอาจลดสมาธิ"
      }
    ]
  }
};

// PLAYER DATA
const STORAGE_KEY = "lifeQuestPlayer";

let player = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  xp: 350,
  completedMissions: []
};

function savePlayer() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
}

function getLevel(xp) {
  return Math.floor(xp / 100) + 1;
}

function updateDashboard() {
  const level = getLevel(player.xp);
  const xpInLevel = player.xp % 100;

  const levelDisplay = document.querySelector(".player-card div:nth-child(1) h2");
  const xpDisplay = document.querySelector(".player-card div:nth-child(2) h2");
  const progressBar = document.querySelector(".progress-bar");

  if (levelDisplay) {
    levelDisplay.textContent = `LEVEL ${String(level).padStart(2, "0")}`;
  }

  if (xpDisplay) {
    xpDisplay.textContent = `${player.xp} XP`;
  }

  if (progressBar) {
    progressBar.style.width = `${xpInLevel}%`;
  }
}

function startMission(category) {
  const mission = missions[category];
  if (!mission) return;

  const oldModal = document.getElementById("game-modal");
  if (oldModal) oldModal.remove();

  const completed = player.completedMissions.includes(category);

  const modal = document.createElement("div");
  modal.id = "game-modal";

  modal.innerHTML = `
    <div class="game-box">
      <button class="close-game" onclick="closeMission()">×</button>
      <p class="eyebrow">LIFE QUEST MISSION</p>
      <h2>${mission.title}</h2>
      <p class="scenario">${mission.scenario}</p>
      <div id="choices"></div>
      <div id="feedback"></div>
      ${completed ? '<p class="xp-earned">คุณผ่านภารกิจนี้แล้ว สามารถฝึกซ้ำได้ แต่จะไม่ได้ XP เพิ่ม</p>' : ''}
    </div>
  `;

  document.body.appendChild(modal);

  const choices = document.getElementById("choices");

  mission.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = `${index + 1}. ${choice.text}`;

    button.addEventListener("click", () => {
      showFeedback(choice.feedback, category);
      choices.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });
    });

    choices.appendChild(button);
  });
}

function showFeedback(message, category) {
  const feedback = document.getElementById("feedback");

  if (!feedback) return;

  if (!player.completedMissions.includes(category)) {
    player.xp += 10;
    player.completedMissions.push(category);

    savePlayer();
    updateDashboard();

    feedback.innerHTML = `
      <h3>MISSION ANALYSIS</h3>
      <p>${message}</p>
      <p class="xp-earned">+10 XP ได้รับประสบการณ์แล้ว!</p>
      <p>ระดับปัจจุบัน: LEVEL ${String(getLevel(player.xp)).padStart(2, "0")}</p>
      <button class="next-button" onclick="closeMission()">กลับหน้าหลัก</button>
    `;
  } else {
    feedback.innerHTML = `
      <h3>MISSION ANALYSIS</h3>
      <p>${message}</p>
      <p class="xp-earned">ภารกิจนี้เคยรับ XP แล้ว ไม่ได้รับ XP เพิ่ม</p>
      <p>ระดับปัจจุบัน: LEVEL ${String(getLevel(player.xp)).padStart(2, "0")}</p>
      <button class="next-button" onclick="closeMission()">กลับหน้าหลัก</button>
    `;
  }
}

function closeMission() {
  const modal = document.getElementById("game-modal");
  if (modal) modal.remove();
}

updateDashboard();
