const MONTHS=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
export function readDate(value) {
  const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value??'');if(!match)return null;
  const [,y,m,d]=match;const year=Number(y),month=Number(m),day=Number(d);
  const leap=year%4===0&&(year%100!==0||year%400===0);
  const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
  return year>0&&day>0&&day<=days[month-1]?{year,month,day,mark:d+' '+MONTHS[month-1],yearLabel:y}:null;
}
export function boundedDate(value,min,max) {
  const date=readDate(value);
  return !!date&&(!readDate(min)||value>=min)&&(!readDate(max)||value<=max);
}
