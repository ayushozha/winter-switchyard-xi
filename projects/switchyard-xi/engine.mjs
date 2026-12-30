export const passes=[[15,10,55,75],[42,90,81,30],[48,12,74,25],[20,44,39,62],[57,74,83,69],[74,16,90,8],[14,76,55,17],[60,58,78,34],[58,88,65,22],[29,64,62,78],[70,40,91,42],[52,16,66,33]]
export function classify([x,y,X,Y],mode){
 if(mode==='switch')return Math.abs(y-Y)>=40
 if(mode==='inside')return x<67&&X>=67&&Math.abs(Y-50)>=10&&Math.abs(Y-50)<=26
 return mode==='all'
}
