
const missions = {
  psychology: {
    title: "Psychology",
    scenario: "เพื่อนร่วมชั้นคนหนึ่งเงียบผิดปกติ ทั้งที่ปกติเขาเป็นคนพูดเก่ง คุณคิดว่าควรทำอย่างไร?",
    choices: [
      {
        text: "ถามเขาตรง ๆ ว่าเกิดอะไรขึ้น",
        feedback: "เป็นการแสดงความใส่ใจ แต่ควรถามด้วยน้ำเสียงที่ไม่กดดัน และเปิดโอกาสให้เขาเลือกว่าจะเล่าหรือไม่"
      },
      {
        text: "สังเกตพฤติกรรมก่อน แล้วค่อยหาโอกาสพูดคุย",
        feedback: "เป็นแนวทางที่คำนึงถึงบริบท ช่วยให้คุณไม่ด่วนสรุปจากพฤติกรรมเพียงครั้งเดียว"
      },
      {
        text: "คิดว่าเขาคงไม่อยากคุย จึงไม่เข้าไปยุ่ง",
        feedback: "การเคารพพื้นที่ส่วนตัวเป็นเรื่องดี แต่คุณยังสามารถแสดงความห่วงใยอย่างเหมาะสมได้"
      }
    ]
  },

  social: {
    title: "Social Intelligence",
    scenario: "คุณอยู่ในกลุ่มเพื่อนที่กำลังพูดคุยกัน แต่มีเพื่อนคนหนึ่งพูดแทรกคุณหลายครั้ง คุณจะรับมืออย่างไร?",
    choices: [
      {
        text: "พูดเสียงดังขึ้นเพื่อให้ตัวเองได้พูด",
        feedback: "คุณกำลังพยายามรักษาพื้นที่ในการสนทนา แต่การเพิ่มระดับเสียงอาจทำให้เกิดการแข่งขันกันพูด"
      },
      {
        text: "พูดอย่างสุภาพว่า ขอพูดให้จบก่อนนะ",
        feedback: "เป็นการสื่อสารอย่างตรงไปตรงมาและรักษาขอบเขตของตัวเอง โดยไม่จำเป็นต้องโจมตีอีกฝ่าย"
      },
      {
        text: "หยุดพูดและปล่อยให้เพื่อนพูดต่อ",
        feedback: "ช่วยลดความขัดแย้งในระยะสั้น แต่ถ้าเกิดซ้ำ ๆ คุณอาจไม่ได้แสดงความต้องการของตัวเอง"
      }
    ]
  },

  thinking: {
    title: "Critical Thinking",
    scenario: "มีเพื่อนบอกว่าพรุ่งนี้ต้องส่งเอกสารที่สำนักงาน แต่คุณได้รับข้อมูลอีกอย่างจากรุ่นพี่ คุณควรทำอย่างไร?",
    choices: [
      {
        text: "เชื่อเพื่อน เพราะเป็นคนที่บอกคุณก่อน",
        feedback: "การได้รับข้อมูลก่อน ไม่ได้หมายความว่าข้อมูลนั้นถูกต้อง ควรตรวจสอบแหล่งที่มา"
      },
      {
        text: "ตรวจสอบประกาศหรือสอบถามสำนักงานโดยตรง",
        feedback: "เป็นวิธีที่น่าเชื่อถือ เพราะคุณกำลังตรวจสอบกับแหล่งข้อมูลที่เกี่ยวข้องโดยตรง"
      },
      {
        text: "ถามเพื่อนหลายคนแล้วเลือกข้อมูลที่คนส่วนใหญ่เห็นด้วย",
        feedback: "การถามหลายคนช่วยให้เห็นข้อมูลเพิ่มขึ้น แต่เสียงส่วนใหญ่ไม่ได้รับประกันความถูกต้อง"
      }
    ]
  },

  decision: {
    title: "Decision Making",
    scenario: "คุณมีงานสำคัญสองอย่างที่ต้องทำในวันนี้ แต่มีเวลาเหลือจำกัด คุณจะตัดสินใจอย่างไร?",
    choices: [
      {
        text: "ทำงานที่ง่ายที่สุดก่อน",
        feedback: "ช่วยสร้างความคืบหน้าได้เร็ว แต่ควรตรวจสอบด้วยว่างานนั้นสำคัญและเร่งด่วนแค่ไหน"
      },
      {
        text: "ประเมินกำหนดส่ง ความสำคัญ และเวลาที่ต้องใช้ของแต่ละงาน",
        feedback: "เป็นการตัดสินใจโดยใช้ข้อมูลและข้อจำกัดจริง ช่วยให้จัดลำดับงานได้เหมาะสมขึ้น"
      },
      {
        text: "ทำทั้งสองอย่างสลับกันไปมา",
        feedback: "อาจช่วยให้รู้สึกว่ากำลังทำทั้งสองงาน แต่การสลับงานบ่อยอาจทำให้เสียสมาธิ"
      }
    ]
  }
};

let totalXP = 350;

function startMission(category) {
  const mission = missions[category];

  if (!mission) return;

  const oldModal = document.getElementById("game-modal");
  if (oldModal) oldModal.remove();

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
    </div>
  `;

  document.body.appendChild(modal);

  const choices = document.getElementById("choices");

  mission.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = `${index + 1}. ${choice.text}`;

    button.addEventListener("click", () => {
      showFeedback(choice.feedback);
      choices.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });
    });

    choices.appendChild(button);
  });
}

function showFeedback(message) {
  const feedback = document.getElementById("feedback");

  totalXP += 10;

  feedback.innerHTML = `
    <h3>MISSION ANALYSIS</h3>
    <p>${message}</p>
    <p class="xp-earned">+10 XP</p>
    <button class="next-button" onclick="closeMission()">กลับหน้าหลัก</button>
  `;

  const experience = document.querySelector(".player-card div:nth-child(2) h2");
  if (experience) {
    experience.textContent = `${totalXP} XP`;
  }
}

function closeMission() {
  const modal = document.getElementById("game-modal");
  if (modal) modal.remove();
}
