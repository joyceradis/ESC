/* Modelo didático independente, com parâmetros arbitrários e sem calibração experimental. */
'use strict';
(function(root){
  function derivatives(y,p){
    const [N,F]=y,{S,G,R}=p;
    const a=.32*S*(.2+.8*G)/(1+R);
    const b=.18*(.2+R+.6*(1-G));
    return [a*(1-N)-(.12+.25*R)*N,b*(1-F)-(.12+.25*N)*F];
  }
  function simulate(p,dt=.25,end=60){
    if(!p||!['S','G','R'].every(k=>Number.isFinite(p[k])&&p[k]>=0&&p[k]<=1) || !Number.isFinite(dt)||dt<=0||dt>1||!Number.isFinite(end)||end<=0||end/dt>100000)throw new RangeError('Parâmetros fora do domínio didático');
    const f=(y,k,a)=>y.map((v,i)=>v+a*k[i]);
    let t=0,y=[.45,.32];const trajectory=[{t,N:y[0],F:y[1]}];
    while(t<end-1e-10){
      const h=Math.min(dt,end-t), k1=derivatives(y,p),k2=derivatives(f(y,k1,h/2),p),k3=derivatives(f(y,k2,h/2),p),k4=derivatives(f(y,k3,h),p);
      y=y.map((v,i)=>v+h*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6);
      t=Math.min(end,t+h);trajectory.push({t,N:y[0],F:y[1]});
    }return trajectory;
  }
  const api={derivatives,simulate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ESCMecanobiologiaModel=api;
})(typeof window!=='undefined'?window:globalThis);
