
async function getSel(){
    const tab = await window.getCurrentTab();
    const res = await chrome.scripting.executeScript({
        target:{tabId:tab.id},
        func:()=>window.getSelection().toString()
    });
    document.getElementById("inputText").value = res[0].result || "";
}

function simpleSum(t){
    const s=t.split(/(?<=[.!?])\s+/);
    return s.slice(0,3).join(" ");
}

function concepts(t){
    const w=t.toLowerCase().match(/\b[a-z]{4,}\b/g)||[];
    let f={};
    w.forEach(x=>f[x]=(f[x]||0)+1);
    return Object.keys(f).slice(0,6);
}

function flow(sentences){
    let out="";
    sentences.forEach((s,i)=>{
        out += "Step "+(i+1)+": "+s+"\n";
    });
    return out;
}

document.getElementById("getSel").onclick = getSel;

document.getElementById("sumBtn").onclick = ()=>{
    let t=document.getElementById("inputText").value.trim();
    if(!t){ alert("No text"); return; }
    let sum = simpleSum(t);
    let cons = concepts(t);
    let fc = flow(sum.split(/(?<=[.!?])\s+/));

    document.getElementById("summary").textContent = sum;
    document.getElementById("concepts").textContent = cons.join(", ");
    document.getElementById("flowchart").textContent = fc;
};
