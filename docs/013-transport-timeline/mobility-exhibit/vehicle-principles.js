(() => {
  'use strict';

  const find = id => document.getElementById(`climb-${id}`);
  const mass = find('mass');
  const grade = find('grade');
  const speed = 10 / 3.6;
  const referenceMass = 80;

  function gravityAlongSlope(totalMass, percent) {
    const riseOverRun = percent / 100;
    const riseOverPath = riseOverRun / Math.hypot(1, riseOverRun);
    return totalMass * 9.81 * riseOverPath;
  }

  const maxPower = gravityAlongSlope(Number(mass.max), Number(grade.max)) * speed;

  function renderClimb() {
    const totalMass = Number(mass.value);
    const percent = Number(grade.value);
    const force = gravityAlongSlope(totalMass, percent);
    const power = force * speed;
    const referencePower = gravityAlongSlope(referenceMass, percent) * speed;
    find('mass-label').value = `${totalMass} kg`;
    find('grade-label').value = `${percent}%`;
    find('force').value = `${Math.round(force)} N`;
    find('power').value = `${Math.round(power)} W`;
    find('chosen-label').textContent = `${totalMass} kg`;
    find('reference-label').textContent = `${Math.round(referencePower)} W`;
    find('chosen-bar').style.width = `${power / maxPower * 100}%`;
    find('reference-bar').style.width = `${referencePower / maxPower * 100}%`;
    mass.setAttribute('aria-valuetext', `${totalMass} 公斤`);
    grade.setAttribute('aria-valuetext', `百分之 ${percent}`);
  }

  mass.addEventListener('input', renderClimb);
  grade.addEventListener('input', renderClimb);
  renderClimb();
})();
