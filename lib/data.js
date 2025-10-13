import { subDays, subHours, format, startOfHour } from 'date-fns';

export const IDEAL_RANGES = {
  temperature: { min: 20, max: 35, unit: '°C' },
  soilMoisture: { min: 30, max: 70, unit: '%' },
  humidity: { min: 50, max: 85, unit: '%' },
};

// This is now only used for initial plant list, not for sensor data
export const myPlants = [
  {
    id: 1,
    name: 'ผักบุ้ง',
    species: 'Ipomoea aquatica',
    status: 'healthy',
    imageId: 'morning-glory',
    plotSize: 2,
    daysToHarvest: 15,
  },
  {
    id: 2,
    name: 'กะเพรา',
    species: 'Ocimum tenuiflorum',
    status: 'healthy',
    imageId: 'holy-basil',
    plotSize: 1.5,
    daysToHarvest: 8,
  },
  {
    id: 3,
    name: 'ตะไคร้',
    species: 'Cymbopogon citratus',
    status: 'healthy',
    imageId: 'lemongrass',
    plotSize: 1.5,
    daysToHarvest: 22,
  },
];


export const getAlerts = (sensorData, status) => {
  const alerts = [];

  if (status === 'offline') {
     alerts.push({
        id: 'alert-sensor-offline',
        message: 'เซ็นเซอร์ออฟไลน์! ไม่สามารถอ่านข้อมูลล่าสุดได้',
        type: 'error'
    });
    // Return early if offline, other alerts are irrelevant
    return alerts;
  }
  
  if (status === 'fluctuate') {
    alerts.push({
        id: 'alert-sensor-fluctuation',
        message: 'ตรวจพบความผันผวนของเซ็นเซอร์ที่ผิดปกติ',
        type: 'warning'
    });
  }

  // Check for out-of-bounds conditions
  if (sensorData.soilMoisture < IDEAL_RANGES.soilMoisture.min && sensorData.soilMoisture > 0) {
    alerts.push({
      id: 'alert-water',
      message: 'ความชื้นในดินต่ำ ต้องการการรดน้ำ',
      type: 'warning',
    });
  }
  if (sensorData.soilMoisture > IDEAL_RANGES.soilMoisture.max) {
    alerts.push({
      id: 'alert-water-over',
      message: 'ความชื้นในดินสูงเกินไป อาจทำให้รากเน่า',
      type: 'warning',
    });
  }
  if (sensorData.temperature > IDEAL_RANGES.temperature.max) {
    alerts.push({
      id: 'alert-temp-high',
      message: `อุณหภูมิสูงเกินไป (${sensorData.temperature.toFixed(0)}°C), ควรพิจารณาลดอุณหภูมิ`,
      type: 'warning',
    });
  }
  if (sensorData.temperature < IDEAL_RANGES.temperature.min && sensorData.temperature > 0) {
    alerts.push({
      id: 'alert-temp-low',
      message: 'อุณหภูมิต่ำ อาจส่งผลต่อการเจริญเติบโต',
      type: 'warning',
    });
  }
  if (sensorData.humidity > IDEAL_RANGES.humidity.max) {
    alerts.push({
      id: 'alert-humidity-high',
      message: 'ความชื้นในอากาศสูงเกินไป',
      type: 'warning',
    });
  }
    if (sensorData.humidity < IDEAL_RANGES.humidity.min && sensorData.humidity > 0) {
    alerts.push({
      id: 'alert-humidity-low',
      message: 'ความชื้นในอากาศต่ำเกินไป',
      type: 'warning',
    });
  }


  if (alerts.length === 0) {
     alerts.push({
        id: 'alert-ok',
        message: 'ทุกอย่างเป็นปกติ สวนของคุณกำลังไปได้สวย!',
        type: 'info',
    })
  }
  
  alerts.push({
    id: 'alert-suggestion',
    message: 'มีคำแนะนำพืชใหม่! ไปที่หน้าคู่มือการปลูก',
    type: 'suggestion',
  });
  
  return alerts;
};

export const plantDatabase = JSON.stringify([
    {"name": "ผักบุ้ง", "imageId": "morning-glory", "light": "สูง", "water_needs": "สูง", "temp_range_celsius": [20, 35], "humidity_percent": [60, 85], "nutrients": ["วิตามิน A", "วิตามิน C", "ธาตุเหล็ก"], "funFact": "ผักบุ้งสามารถเติบโตได้ทั้งบนบกและในน้ำ!", "growingTip": "ชอบดินชุ่มน้ำและแสงแดดจัด ควรเก็บเกี่ยวตอนเช้าจะกรอบอร่อย", "seasons": ["hot", "rainy"]},
    {"name": "กะเพรา", "imageId": "holy-basil", "light": "สูง", "water_needs": "ปานกลาง", "temp_range_celsius": [20, 35], "humidity_percent": [50, 70], "nutrients": ["เบต้าแคโรทีน", "แคลเซียม"], "funFact": "ในศาสนาฮินดู กะเพราถือเป็นพืชศักดิ์สิทธิ์", "growingTip": "ยิ่งเด็ดยอดบ่อยๆ ยิ่งแตกใบใหม่เยอะขึ้น ไม่ชอบน้ำขังแฉะ", "seasons": ["hot", "rainy", "cool"]},
    {"name": "พริกขี้หนู", "imageId": "chilli", "light": "สูง", "water_needs": "ปานกลาง", "temp_range_celsius": [20, 35], "humidity_percent": [50, 70], "nutrients": ["วิตามิน C", "แคปไซซิน"], "funFact": "ความเผ็ดของพริกมีไว้เพื่อป้องกันไม่ให้สัตว์เลี้ยงลูกด้วยนมมากิน แต่สำหรับนกแล้วกลับไม่รู้สึกเผ็ดเลย!", "growingTip": "ต้องการแสงแดดเต็มวันและดินที่ระบายน้ำได้ดี", "seasons": ["hot", "cool"]},
    {"name": "แตงกวา", "imageId": "cucumber", "light": "สูง", "water_needs": "สูง", "temp_range_celsius": [18, 30], "humidity_percent": [60, 80], "nutrients": ["วิตามิน K", "โพแทสเซียม"], "funFact": "รู้หรือไม่ว่าแตงกวาจริงๆ แล้วเป็นผลไม้ ไม่ใช่ผัก!", "growingTip": "ทำค้างให้ต้นเลื้อยขึ้นไปจะช่วยให้ผลสวยและไม่เน่าเสีย", "seasons": ["rainy", "cool"]},
    {"name": "ถั่วฝักยาว", "imageId": "long-bean", "light": "สูง", "water_needs": "ปานกลาง", "temp_range_celsius": [20, 32], "humidity_percent": [60, 75], "nutrients": ["โปรตีน", "ไฟเบอร์"], "funFact": "ถั่วฝักยาวบางสายพันธุ์สามารถยาวได้ถึง 1 เมตรเลยทีเดียว!", "growingTip": "เป็นพืชเถาเลื้อยที่ต้องการค้างให้ยึดเกาะ ควรเก็บฝักในขณะที่ยังอ่อน", "seasons": ["rainy", "cool"]},
    {"name": "ตะไคร้", "imageId": "lemongrass", "light": "สูง", "water_needs": "ปานกลาง", "temp_range_celsius": [22, 30], "humidity_percent": [70, 90], "nutrients": ["สารต้านอนุมูลอิสระ"], "funFact": "น้ำมันหอมระเหยจากตะไคร้สามารถไล่ยุงได้", "growingTip": "ปลูกง่ายมาก แค่เอาเหง้าแก่ๆ ไปปักในดินชื้นๆ ก็เติบโตได้แล้ว", "seasons": ["hot", "rainy", "cool"]}
]);

// Mock data generation is no longer needed and has been removed.
