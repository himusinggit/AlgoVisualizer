const cont=document.querySelector('.container');
const noBars=document.querySelector('.nobars');
const markers=document.querySelector('#markersToggle');
const resetBtn=document.querySelector('#btnReset');
const startBtn=document.querySelector('#btnStart');
const stopWatch=document.querySelector('.stopwatch-display');
const pauseBtn=document.querySelector('#btnPause');
const typeSelect=document.querySelector('#algoSelect');
let pauseFlag=false;
pauseBtn.onclick=()=>{pauseFlag=true;}
// console.log(object);
let n=Number(noBars.value);
let speed=500;
function drawBars(){
    cont.innerHTML='';
    for(let i=0;i<n;i++){
        const height=Math.floor(Math.random()*250)+11;
        const div=document.createElement('div');
        div.classList.add('bar');
        div.classList.add(`no${i}`);
        div.style.height = `${height}px`;
        cont.appendChild(div);
    }
}
drawBars();
function clsS(a){
    return document.querySelector(a).style;
}
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const merge=async (s,mid,e,timer)=>{

    let heights=[];
    let i=s;
    let j=mid+1;
    for(let k=s;k<=mid && markers.checked;k++){
        clsS(`.no${k}`).backgroundColor="red";
    }
    for(let k=mid+1;k<=e && markers.checked;k++){
        clsS(`.no${k}`).backgroundColor="blue";
    }
    while(i<=mid && j<=e){
        if(Number(clsS(`.no${i}`).height.split('p')[0])<Number(clsS(`.no${j}`).height.split('p')[0])){
            heights.push(clsS(`.no${i}`).height);
            i++;
        }
        else{
            heights.push(clsS(`.no${j}`).height);
            j++;
        }
    }
    while(i<=mid){
        heights.push(clsS(`.no${i}`).height);
        i++;
    }
    while(j<=e){
        heights.push(clsS(`.no${j}`).height);
        j++;
    }
    i=s;
    for(let k=0;k<heights.length;k++){
        clsS(`.no${i}`).height=heights[k];
        i++;
        if(pauseFlag){
            // pauseFlag=false;
            noBars.disabled=false;
            markers.disabled=false;
            resetBtn.disabled=false;
            typeSelect.disabled=false;
            startBtn.disabled=false;
            clearInterval(timer);
            for(let k=0;k<n;k++){
                clsS(`.no${k}`).backgroundColor="green";
            }
            return "pause";
        }
        await sleep(speed);
    }
    for(let k=s;k<=mid && markers.checked;k++){
        clsS(`.no${k}`).backgroundColor="green";
    }
    for(let k=mid+1;k<=e && markers.checked;k++){
        clsS(`.no${k}`).backgroundColor="green";
    }
}
const mergeSortCaller=async (s,e)=>{
    let time=0;
    const curTime=Date.now();
    const timer=setInterval(()=>{
        time=Date.now()-curTime;
        stopWatch.innerHTML=`${Math.floor(time/60000)}:${(Math.floor(time/1000))%60}<span class="stopwatch-ms">.${Math.floor((time%1000)/10)>10?Math.floor((time%1000)/10):`0${Math.floor((time%1000)/10)}`}</span>`;
    },10);
    startBtn.disabled=true;
    noBars.disabled=true;
    resetBtn.disabled=true;
    typeSelect.disabled=true;
    markers.disabled=true;
    const mergeSort=async (s,e)=>{
        if(pauseFlag){
            return;
        }
        if(s<e){
            let mid=Math.floor((s+e)/2);
            await mergeSort(s,mid);
            await mergeSort(mid+1,e);
            await merge(s,mid,e,timer);
            // await sleep(speed);
        } 
    }
    await mergeSort(s,e);
    pauseFlag=false;
    clearInterval(timer);
    noBars.disabled=false;
    markers.disabled=false;
    typeSelect.disabled=false;
    resetBtn.disabled=false;
    startBtn.disabled=false;
}
const partition=async (s,e,timer)=>{
    const pivot=e;
    if(markers.checked)clsS(`.no${pivot}`).backgroundColor="red";
    let i=s;
    for(let j=s;j<e;j++){
        if(markers.checked)clsS(`.no${j}`).backgroundColor="white";
        if(pauseFlag){
            // pauseFlag=false;
            noBars.disabled=false;
            markers.disabled=false;
            resetBtn.disabled=false;
            startBtn.disabled=false;
            typeSelect.disabled=false;
            clearInterval(timer);
            for(let k=0;k<n;k++){
                clsS(`.no${k}`).backgroundColor="green";
            }
            return "pause";
        }
        if(Number(clsS(`.no${j}`).height.split('p')[0])<Number(clsS(`.no${pivot}`).height.split('p')[0])){
            if(markers.checked){
                clsS(`.no${i}`).backgroundColor="blue";
                clsS(`.no${j}`).backgroundColor="blue";
                await sleep(speed);
            }
            let temp=clsS(`.no${i}`).height;
            clsS(`.no${i}`).height=clsS(`.no${j}`).height;
            clsS(`.no${j}`).height=temp;
            if(markers.checked){
                clsS(`.no${i}`).backgroundColor="green";
                clsS(`.no${j}`).backgroundColor="green";
            }
            i++;
        }
        await sleep(speed);
        clsS(`.no${j}`).backgroundColor="green";
    }
    if(markers.checked){
        clsS(`.no${e}`).backgroundColor="blue";
        clsS(`.no${i}`).backgroundColor="blue";
        await sleep(speed);
    }
    let temp=clsS(`.no${i}`).height;
    clsS(`.no${i}`).height=clsS(`.no${pivot}`).height;
    clsS(`.no${pivot}`).height=temp;
    clsS(`.no${e}`).backgroundColor="green";
    clsS(`.no${i}`).backgroundColor="green";
    return i;
}
const quickSortCaller=async (s,e)=>{
        let time=0;
    const curTime=Date.now();
    const timer=setInterval(()=>{
        time=Date.now()-curTime;
        stopWatch.innerHTML=`${Math.floor(time/60000)}:${(Math.floor(time/1000))%60}<span class="stopwatch-ms">.${Math.floor((time%1000)/10)>10?Math.floor((time%1000)/10):`0${Math.floor((time%1000)/10)}`}</span>`;
    },10);
    startBtn.disabled=true;
    noBars.disabled=true;
    resetBtn.disabled=true;
    typeSelect.disabled=true;
    markers.disabled=true;
    const quickSort=async (s,e)=>{
        if(pauseFlag){
            return;
        }
        if(s<e){
            let loc=await partition(s,e,timer);
            await quickSort(s,loc-1);
            await quickSort(loc+1,e);
        }
    }
    await quickSort(s,e);
    pauseFlag=false;
    clearInterval(timer);
    noBars.disabled=false;
    typeSelect.disabled=false;
    markers.disabled=false;
    resetBtn.disabled=false;
    startBtn.disabled=false;

}
const insertionSort=async ()=>{
    let time=0;
    const curTime=Date.now();
    const timer=setInterval(()=>{
        time=Date.now()-curTime;
        stopWatch.innerHTML=`${Math.floor(time/60000)}:${(Math.floor(time/1000))%60}<span class="stopwatch-ms">.${Math.floor((time%1000)/10)>10?Math.floor((time%1000)/10):`0${Math.floor((time%1000)/10)}`}</span>`;
    },10);
    startBtn.disabled=true;
    noBars.disabled=true;
    typeSelect.disabled=true;
    resetBtn.disabled=true;
    markers.disabled=true;
    for(let i=1;i<n;i++){
        const key=clsS(`.no${i}`).height;
        let j=i-1;
        while (j >= 0 && Number(clsS(`.no${j}`).height.split('p')[0]) > Number(key.split('p')[0])) {
            if(pauseFlag){
                pauseFlag=false;
                noBars.disabled=false;
                markers.disabled=false;
                typeSelect.disabled=false;
                resetBtn.disabled=false;
                startBtn.disabled=false;
                clearInterval(timer);
                return;
            }
            if(markers.checked)clsS(`.no${j+1}`).backgroundColor="white";
            clsS(`.no${j+1}`).height=clsS(`.no${j}`).height;
            await sleep(speed);
            j--;
        }
        for(let k=j+1;k<=i && markers.checked;k++){
            clsS(`.no${k}`).backgroundColor="green";
        }
        clsS(`.no${j + 1}`).height = key;
        // await sleep(speed);
    }
    clearInterval(timer);
    noBars.disabled=false;
    typeSelect.disabled=false;
    markers.disabled=false;
    resetBtn.disabled=false;
    startBtn.disabled=false;
}
const selectionSort=async()=>{
        let time=0;
    const curTime=Date.now();
    const timer=setInterval(()=>{
        time=Date.now()-curTime;
        stopWatch.innerHTML=`${Math.floor(time/60000)}:${(Math.floor(time/1000))%60}<span class="stopwatch-ms">.${Math.floor((time%1000)/10)>10?Math.floor((time%1000)/10):`0${Math.floor((time%1000)/10)}`}</span>`;
    },10);
    startBtn.disabled=true;
    noBars.disabled=true;
    typeSelect.disabled=true;
    resetBtn.disabled=true;
    markers.disabled=true;
    for(let i=0;i<n-1;i++){
        let minIndex=i;
        if(markers.checked){
            clsS(`.no${minIndex}`).backgroundColor="purple";
            clsS(`.no${i}`).backgroundColor="red";
        }
        for(let j=i+1;j<n;j++){
             if(pauseFlag){
                pauseFlag=false;
                noBars.disabled=false;
                markers.disabled=false;
                typeSelect.disabled=false;
                resetBtn.disabled=false;
                startBtn.disabled=false;
                clearInterval(timer);
                return;
            }
            markers.checked && (clsS(`.no${j}`).backgroundColor="white");
            if(Number(clsS(`.no${minIndex}`).height.split('p')[0])>Number(clsS(`.no${j}`).height.split('p')[0])){
                if(markers.checked){
                    await sleep(speed);
                    if(minIndex!=i)clsS(`.no${minIndex}`).backgroundColor="green";
                }
                minIndex=j;

                markers.checked && (clsS(`.no${minIndex}`).backgroundColor="purple");
            }
            await sleep(speed);
            if(minIndex!=j && markers.checked)clsS(`.no${j}`).backgroundColor="green";
        }
        if(markers.checked){
            clsS(`.no${i}`).backgroundColor="blue";
            clsS(`.no${minIndex}`).backgroundColor="blue";
            await sleep(speed);
        }
        let temp=clsS(`.no${i}`).height;
        clsS(`.no${i}`).height=clsS(`.no${minIndex}`).height;
        clsS(`.no${minIndex}`).height=temp;
        for(let j=0;j<n && markers.checked;j++){
            clsS(`.no${j}`).backgroundColor="green";
        }
    }
    clearInterval(timer);
    noBars.disabled=false;
    typeSelect.disabled=false;
    markers.disabled=false;
    resetBtn.disabled=false;
    startBtn.disabled=false;
}
const bubblesort=async()=>{
    let time=0;
    const curTime=Date.now();
    const timer=setInterval(()=>{
        time=Date.now()-curTime;
        stopWatch.innerHTML=`${Math.floor(time/60000)}:${(Math.floor(time/1000))%60}<span class="stopwatch-ms">.${Math.floor((time%1000)/10)>10?Math.floor((time%1000)/10):`0${Math.floor((time%1000)/10)}`}</span>`;
    },10);
    startBtn.disabled=true;
    typeSelect.disabled=true;
    noBars.disabled=true;
    resetBtn.disabled=true;
    markers.disabled=true;
    if(markers.checked){
        document.querySelector('#speedSlider').value=1;
        speed=500;
    }
    // speedSlider.disabled=true;
    for(let i=0;i<n-1;i++){
        for(let j=0;j<n-i-1;j++){
            if(pauseFlag){
                pauseFlag=false;
                noBars.disabled=false;
                typeSelect.disabled=false;
                markers.disabled=false;
                resetBtn.disabled=false;
                startBtn.disabled=false;
                clearInterval(timer);
                return;
            }
            if(markers.checked){
                clsS(`.no${j}`).backgroundColor='white';
                clsS(`.no${j+1}`).backgroundColor='white';
            }
            // clsS(`.no${j}`).backgroundColor='white';
            // clsS(`.no${j+1}`).backgroundColor='white';
            // console.log(clsS(`.no${j}`).height.split('p')[0]);
            await sleep(speed);
            if(Number(clsS(`.no${j}`).height.split('p')[0])>Number(clsS(`.no${j+1}`).height.split('p')[0])){
                let temp=clsS(`.no${j}`).height;
                if(markers.checked){
                    clsS(`.no${j}`).backgroundColor='blue';
                    clsS(`.no${j+1}`).backgroundColor='blue';
                    await sleep(speed);
                }

                clsS(`.no${j}`).height=clsS(`.no${j+1}`).height;
                clsS(`.no${j+1}`).height=temp;
            }
            if(markers.checked){
                clsS(`.no${j}`).backgroundColor='rgb(81, 231, 116)';
                clsS(`.no${j+1}`).backgroundColor='rgb(81, 231, 116)';
            }
            markers.checked && await sleep(speed);
        }
        // console.log(`pass${i}`);
    }
    clearInterval(timer);
    noBars.disabled=false;
    typeSelect.disabled=false;
    markers.disabled=false;
    resetBtn.disabled=false;
    startBtn.disabled=false;
    // speedSlider.disabled=false;
}
document.querySelector('.start').onclick=async()=>{
    switch(typeSelect.value){
        case 'bubble':await bubblesort();break;
        case 'selection':await selectionSort();break;
        case 'insertion':await insertionSort();break;
        case 'merge':await mergeSortCaller(0,n-1);break;
        case 'quick':await quickSortCaller(0,n-1);break;
    }
};
document.querySelector('.nobars').addEventListener('change',(e)=>{
    n=Number(e.target.value);
    drawBars();
})
document.querySelector('#speedSlider').addEventListener('change',(e)=>{
    speed=500/Number(e.target.value);
})
resetBtn.addEventListener('click',()=>{
    drawBars();
    stopWatch.innerHTML=`00:00<span class="stopwatch-ms">.00</span>`;
});