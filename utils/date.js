const TOTAL_DAYS = 30000;

function calculateLifeData(birthday) {
  const birthDate = new Date(birthday);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const birthTimestamp = birthDate.getTime();
  const todayTimestamp = today.getTime();

  if (todayTimestamp < birthTimestamp) {
    throw new Error('出生日期不能晚于今天');
  }

  const diffTime = todayTimestamp - birthTimestamp;
  const passedDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const age = Math.floor(passedDays / 365.25);

  const totalDays = TOTAL_DAYS;
  const remainingDays = totalDays - passedDays;
  const percentage = Math.min((passedDays / totalDays) * 100, 100);

  const years = Math.floor(passedDays / 365);
  const remainingAfterYears = passedDays % 365;
  const months = Math.floor(remainingAfterYears / 30);
  const days = remainingAfterYears % 30;

  return {
    birthday,
    age,
    totalDays,
    passedDays,
    remainingDays,
    percentage,
    years,
    months,
    days
  };
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getAgeDescription(years) {
  if (years < 1) return '婴儿';
  if (years < 3) return '幼儿';
  if (years < 6) return '学前';
  if (years < 12) return '儿童';
  if (years < 18) return '少年';
  if (years < 25) return '青年';
  if (years < 40) return '成年早期';
  if (years < 60) return '中年';
  return '老年';
}

function getLifeStage(percentage) {
  if (percentage < 10) return '人生的开始，充满可能';
  if (percentage < 25) return '成长与探索的阶段';
  if (percentage < 50) return '奋斗与积累的时光';
  if (percentage < 75) return '成熟与收获的年华';
  if (percentage < 90) return '深思与传承的时期';
  return '人生的后半程，珍惜当下';
}

module.exports = {
  TOTAL_DAYS,
  calculateLifeData,
  formatDate,
  getAgeDescription,
  getLifeStage
};
