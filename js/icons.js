/* Vonko Mini Games - cute SVG icons (no emojis). Each icon is drawn on a 24 x 24 grid. */
const ROUND='stroke="currentColor" stroke-width="2" stroke-linejoin="round"';
const ICONS={
  star:{name:"Star",color:"#ffc233",svg:'<polygon '+ROUND+' points="12,2.5 14.9,8.9 21.5,9.6 16.6,14.1 18,20.8 12,17.4 6,20.8 7.4,14.1 2.5,9.6 9.1,8.9"/>'},
  heart:{name:"Heart",color:"#f0629f",svg:'<path d="M12 21.2C6.5 17.2 3 13.7 3 9.6A4.7 4.7 0 0 1 12 7.4a4.7 4.7 0 0 1 9 2.2c0 4.1-3.5 7.6-9 11.6z"/>'},
  gift:{name:"Gift",color:"#b57cff",svg:'<rect x="3" y="10" width="18" height="11" rx="2"/><rect x="2" y="6.5" width="20" height="4.5" rx="1.5"/><rect x="10.5" y="6.5" width="3" height="14.5" fill="#000" fill-opacity=".2"/><path d="M12 6.5C9 6.5 7 5 7.5 3.5 8.2 1.8 11 3 12 6.5zM12 6.5c3 0 5-1.5 4.5-3C15.8 1.8 13 3 12 6.5z"/>'},
  crown:{name:"Crown",color:"#ff9f1c",svg:'<polygon '+ROUND+' points="3,17.5 2.5,7 8,11.5 12,5 16,11.5 21.5,7 21,17.5"/><rect x="3" y="18.5" width="18" height="3" rx="1.5"/>'},
  bolt:{name:"Bolt",color:"#5ac8fa",svg:'<polygon '+ROUND+' points="13.5,2.5 5,13.5 11,13.5 9.5,21.5 19,10 13,10"/>'},
  smile:{name:"Smile",color:"#19b7a3",svg:'<circle cx="12" cy="12" r="10"/><circle cx="8.5" cy="10" r="1.7" fill="#000" fill-opacity=".45"/><circle cx="15.5" cy="10" r="1.7" fill="#000" fill-opacity=".45"/><path d="M7.5 14.5c1 3.2 8 3.2 9 0" stroke="#000" stroke-opacity=".45" stroke-width="1.8" fill="none" stroke-linecap="round"/>'},
  sun:{name:"Sun",color:"#f2593a",svg:'<circle cx="12" cy="12" r="5"/><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="1.8" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22.2"/><line x1="1.8" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22.2" y2="12"/><line x1="4.8" y1="4.8" x2="6.4" y2="6.4"/><line x1="17.6" y1="17.6" x2="19.2" y2="19.2"/><line x1="4.8" y1="19.2" x2="6.4" y2="17.6"/><line x1="17.6" y1="6.4" x2="19.2" y2="4.8"/></g>'},
  moon:{name:"Moon",color:"#7c83fd",svg:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>'},
  cloud:{name:"Cloud",color:"#7fc8f0",svg:'<circle cx="8" cy="14" r="4.5"/><circle cx="14" cy="11" r="5.5"/><circle cx="18.5" cy="15" r="3.5"/><rect x="6" y="14" width="14" height="5" rx="2.5"/>'},
  flower:{name:"Flower",color:"#ff7eb6",svg:'<circle cx="12" cy="6" r="3.8"/><circle cx="17.7" cy="10.1" r="3.8"/><circle cx="15.5" cy="16.9" r="3.8"/><circle cx="8.5" cy="16.9" r="3.8"/><circle cx="6.3" cy="10.1" r="3.8"/><circle cx="12" cy="12" r="3.4" fill="#ffd23f"/>'},
  fish:{name:"Fish",color:"#2fa4ff",svg:'<ellipse cx="10" cy="12" rx="7.5" ry="5.2"/><polygon points="15.5,12 22.5,6.5 22.5,17.5"/><circle cx="6.5" cy="10.8" r="1.3" fill="#fff"/>'},
  apple:{name:"Apple",color:"#e63946",svg:'<path d="M12 7c-2-1.5-7-1-7 5 0 5 3 9 5 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-9 0-6-5-6.5-7-5z"/><path d="M12 7c0-3 1-4.5 3-5 0 2-1 4-3 5z" fill="#2fbf71"/>'},
  house:{name:"House",color:"#f4a261",svg:'<polygon '+ROUND+' points="2.5,12 12,3.5 21.5,12"/><rect x="4.5" y="11" width="15" height="10" rx="1"/><rect x="10" y="14.5" width="4" height="6.5" rx="1" fill="#000" fill-opacity=".25"/>'},
  tree:{name:"Tree",color:"#2fbf71",svg:'<polygon '+ROUND+' points="12,2.5 18.5,12.5 5.5,12.5"/><polygon '+ROUND+' points="12,8 20.5,18.5 3.5,18.5"/><rect x="10.5" y="18.5" width="3" height="3.5" rx="1" fill="#a0602b"/>'},
  music:{name:"Music",color:"#9b5de5",svg:'<circle cx="6.5" cy="18" r="3.5"/><circle cx="16.5" cy="16" r="3.5"/><rect x="9" y="4" width="2.6" height="14"/><rect x="19" y="2" width="2.6" height="14"/><polygon points="9,4 21.6,2 21.6,5.5 9,7.5"/>'},
  balloon:{name:"Balloon",color:"#ef476f",svg:'<ellipse cx="12" cy="9.5" rx="6.5" ry="7.5"/><polygon points="12,17 10,20 14,20"/><path d="M12 20c-1.5 1-1.5 2 0 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="9.5" cy="7" rx="1.6" ry="2.6" fill="#fff" fill-opacity=".45"/>'}
};

/* a stand-alone icon, as an SVG string */
function iconSvg(key,size,color){
  const c=color||ICONS[key].color;
  return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="'+c+'" color="'+c+'" aria-hidden="true">'+ICONS[key].svg+'</svg>';
}

/* an icon placed inside a bigger SVG (used on the wheel) */
function iconInGroup(key,x,y,size,rotate,color){
  return '<g transform="translate('+x+' '+y+') rotate('+rotate+') scale('+size/24+') translate(-12 -12)" fill="'+color+'" color="'+color+'">'+ICONS[key].svg+'</g>';
}
