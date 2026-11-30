// Frame-rate independent damped motion; tested without a browser.
(function(root){
 function approach(value,target,rate,dt){return target+(value-target)*Math.exp(-rate*Math.min(.1,dt));}
 function tapAge(age){return age<0||age>.23?0:Math.sin(Math.PI*age/.23);}
 function armPath(side,x,y){const sx=side==='left'?139:229;const elbow=side==='left'?sx-9:sx+12;return `M ${sx} 224 Q ${elbow} ${246+(y-267)*.2} ${x} ${y}`;}
 const api={approach,tapAge,armPath};if(typeof module!=='undefined')module.exports=api;else root.MochiMotion=api;
})(typeof window!=='undefined'?window:this);
