export function weightedAverage(subjects){
  if(!Array.isArray(subjects)||subjects.length===0) throw new RangeError('subjects must be a non-empty array');
  let points=0,credits=0;
  for(const s of subjects){
    const credit=s.credits??s.weight??1;
    if(typeof s.score!=='number'||s.score<0||s.score>100) throw new RangeError('score must be 0-100');
    if(typeof credit!=='number'||credit<=0) throw new RangeError('credits must be positive');
    points+=s.score*credit; credits+=credit;
  }
  return Math.round((points/credits)*100)/100;
}
export function letterGrade(score){
  if(typeof score!=='number'||score<0||score>100) throw new RangeError('score must be 0-100');
  if(score>=90) return {letter:'A',zh:'優',gpa:4.0,pass:true};
  if(score>=80) return {letter:'B',zh:'甲',gpa:3.0,pass:true};
  if(score>=70) return {letter:'C',zh:'乙',gpa:2.0,pass:true};
  if(score>=60) return {letter:'D',zh:'丙',gpa:1.0,pass:true};
  return {letter:'F',zh:'丁',gpa:0,pass:false};
}
// Average score needed on remainingCredits to reach target overall.
export function neededScore({earnedPoints,earnedCredits,remainingCredits,target}){
  if(remainingCredits<=0) throw new RangeError('remainingCredits must be positive');
  const needed=(target*(earnedCredits+remainingCredits)-earnedPoints)/remainingCredits;
  return {needed:Math.round(needed*100)/100,possible:needed<=100,alreadySecured:needed<=0};
}
