
window.getCurrentTab = function(){
    return new Promise(r=>chrome.tabs.query({active:true,currentWindow:true},t=>r(t[0])));
}
