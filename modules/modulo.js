document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('keydown',function(e){if(e.key==='F12'||e.keyCode===123){e.preventDefault();return!1}
const isModifier=e.ctrlKey||e.metaKey;const isAlt=e.altKey;const isShift=e.shiftKey;if(isModifier){if(isShift){if(e.key==='I'||e.key==='i'||e.keyCode===73){e.preventDefault();return!1}
if(e.key==='J'||e.key==='j'||e.keyCode===74){e.preventDefault();return!1}
if(e.key==='C'||e.key==='c'||e.keyCode===67){e.preventDefault();return!1}
if(e.key==='K'||e.key==='k'||e.keyCode===75){e.preventDefault();return!1}
if(e.key==='M'||e.key==='m'||e.keyCode===77){e.preventDefault();return!1}
if(e.key==='E'||e.key==='e'||e.keyCode===69){e.preventDefault();return!1}}
if(e.key==='U'||e.key==='u'||e.keyCode===85){e.preventDefault();return!1}
if(e.key==='S'||e.key==='s'||e.keyCode===83){e.preventDefault();return!1}
if(e.key==='P'||e.key==='p'||e.keyCode===80){e.preventDefault();return!1}}
if(e.metaKey&&isAlt){if(e.key==='I'||e.key==='i'||e.keyCode===73||e.key==='J'||e.key==='j'||e.keyCode===74||e.key==='C'||e.key==='c'||e.keyCode===67||e.key==='U'||e.key==='u'||e.keyCode===85){e.preventDefault();return!1}}})
