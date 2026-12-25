// Shell occupancy for the first 20 elements and their common monatomic ions.
export function shells(n){
  if(!Number.isInteger(n)||n<0||n>20)throw new RangeError('Expected 0–20 electrons')
  return [2,8,8,2].map(cap=>{
    const count=Math.min(n,cap)
    n-=count
    return count
  }).filter(Boolean)
}
export const elements='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ')
export const ionCharge={H:1,Li:1,Be:2,N:-3,O:-2,F:-1,Na:1,Mg:2,Al:3,P:-3,S:-2,Cl:-1,K:1,Ca:2}
export const valence={H:1,Cl:7,C:4,O:6,N:5}
// Each atom has a mark style and the directions of its lone pairs.
// Each edge gives two atom indices and the number of shared pairs.
const atom=(symbol,x,y,cross=false,lone='')=>({symbol,x,y,cross,lone})
function diatomic(a,b,pairs,left,right){
  return {atoms:[atom(a,90,90,false,left),atom(b,190,90,true,right)],bonds:[[0,1,pairs]]}
}
export const molecules={
  'H₂':diatomic('H','H',1,'',''),
  'Cl₂':diatomic('Cl','Cl',1,'wns','ens'),
  'H₂O':{atoms:[atom('O',140,85,false,'ne'),atom('H',50,85,true),atom('H',140,157,true)],bonds:[[0,1,1],[0,2,1]]},
  'CH₄':{atoms:[atom('C',140,90),atom('H',55,90,true),atom('H',225,90,true),atom('H',140,20,true),atom('H',140,160,true)],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},
  'NH₃':{atoms:[atom('N',140,80,false,'n'),atom('H',55,80,true),atom('H',225,80,true),atom('H',140,155,true)],bonds:[[0,1,1],[0,2,1],[0,3,1]]},
  'HCl':diatomic('H','Cl',1,'','ens'),
  'CH₃OH':{atoms:[atom('C',100,90),atom('O',180,90,true,'ns'),atom('H',25,90,true),atom('H',100,20,true),atom('H',100,160,true),atom('H',255,90)],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1]]},
  'C₂H₄':{atoms:[atom('C',90,90),atom('C',190,90,true),atom('H',90,20,true),atom('H',90,160,true),atom('H',190,20),atom('H',190,160)],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]},
  'O₂':diatomic('O','O',2,'ns','ns'),
  'CO₂':{atoms:[atom('O',44,90,true,'ns'),atom('C',140,90),atom('O',236,90,true,'ns')],bonds:[[0,1,2],[1,2,2]]},
  'N₂':diatomic('N','N',3,'w','e')
}
