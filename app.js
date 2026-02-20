class AlgoVisionUltra {
    constructor() {
        this.array = [];
        this.isPaused = false;
        this.stats = { comparisons:0, swaps:0, steps:0 };
        this.speedSlider = document.getElementById("speedSlider");
        this.container = document.getElementById("arrayContainer");

        this.initEvents();
        this.initChart();
        this.generateArray();
    }

    initEvents(){
        generateBtn.onclick = () => this.generateArray();
        startBtn.onclick = () => this.start();
        pauseBtn.onclick = () => this.isPaused = !this.isPaused;
        themeToggle.onclick = () => document.body.classList.toggle("light");
        algorithmSelect.onchange = (e)=> this.updateComplexity(e.target.value);
    }

    initChart(){
        const ctx = document.getElementById('performanceChart').getContext('2d');
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Comparisons','Swaps','Steps'],
                datasets: [{
                    label: 'Performance Metrics',
                    data: [0,0,0]
                }]
            }
        });
    }

    updateChart(){
        this.chart.data.datasets[0].data = [
            this.stats.comparisons,
            this.stats.swaps,
            this.stats.steps
        ];
        this.chart.update();
    }

    generateArray(){
        this.array=[];
        this.container.innerHTML="";
        this.resetStats();

        for(let i=0;i<50;i++){
            let val=Math.floor(Math.random()*300)+20;
            this.array.push(val);

            let bar=document.createElement("div");
            bar.className="bar";
            bar.style.height=val+"px";
            this.container.appendChild(bar);
        }
    }

    resetStats(){
        this.stats={comparisons:0,swaps:0,steps:0};
        this.updateStats();
    }

    updateStats(){
        comparisons.innerText=this.stats.comparisons;
        swaps.innerText=this.stats.swaps;
        steps.innerText=this.stats.steps;
        this.updateChart();
    }

    sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }
    async waitPause(){ while(this.isPaused) await this.sleep(100); }

    updateComplexity(algo){
        const map={
            bubble:"O(n²)",
            selection:"O(n²)",
            insertion:"O(n²)",
            merge:"O(n log n)",
            quick:"O(n log n) average"
        };
        complexityText.innerText="Time Complexity: "+map[algo];
    }

    async start(){
        let algo=algorithmSelect.value;
        if(algo==="bubble") await this.bubbleSort();
        if(algo==="selection") await this.selectionSort();
        if(algo==="insertion") await this.insertionSort();
        if(algo==="merge") await this.mergeSort(0,this.array.length-1);
        if(algo==="quick") await this.quickSort(0,this.array.length-1);
        this.markSorted();
    }

    async bubbleSort(){
        let bars=document.getElementsByClassName("bar");
        for(let i=0;i<this.array.length;i++){
            for(let j=0;j<this.array.length-i-1;j++){
                await this.waitPause();
                this.stats.steps++;
                this.stats.comparisons++;

                if(this.array[j]>this.array[j+1]){
                    this.stats.swaps++;
                    [this.array[j],this.array[j+1]]=
                    [this.array[j+1],this.array[j]];
                    bars[j].style.height=this.array[j]+"px";
                    bars[j+1].style.height=this.array[j+1]+"px";
                }

                this.updateStats();
                await this.sleep(200-this.speedSlider.value);
            }
        }
    }

    async selectionSort(){
        let bars=document.getElementsByClassName("bar");
        for(let i=0;i<this.array.length;i++){
            let min=i;
            for(let j=i+1;j<this.array.length;j++){
                await this.waitPause();
                this.stats.steps++;
                this.stats.comparisons++;

                if(this.array[j]<this.array[min]) min=j;

                this.updateStats();
                await this.sleep(200-this.speedSlider.value);
            }
            if(min!==i){
                this.stats.swaps++;
                [this.array[i],this.array[min]]=
                [this.array[min],this.array[i]];
                bars[i].style.height=this.array[i]+"px";
                bars[min].style.height=this.array[min]+"px";
            }
        }
    }

    async insertionSort(){
        let bars=document.getElementsByClassName("bar");
        for(let i=1;i<this.array.length;i++){
            let key=this.array[i],j=i-1;
            while(j>=0&&this.array[j]>key){
                await this.waitPause();
                this.stats.steps++;
                this.stats.comparisons++;
                this.stats.swaps++;

                this.array[j+1]=this.array[j];
                bars[j+1].style.height=this.array[j]+"px";
                j--;
                this.updateStats();
                await this.sleep(200-this.speedSlider.value);
            }
            this.array[j+1]=key;
            bars[j+1].style.height=key+"px";
        }
    }

    async mergeSort(l,r){
        if(l>=r) return;
        let m=Math.floor((l+r)/2);
        await this.mergeSort(l,m);
        await this.mergeSort(m+1,r);
        await this.merge(l,m,r);
    }

    async merge(l,m,r){
        let bars=document.getElementsByClassName("bar");
        let left=this.array.slice(l,m+1);
        let right=this.array.slice(m+1,r+1);
        let i=0,j=0,k=l;

        while(i<left.length&&j<right.length){
            await this.waitPause();
            this.stats.steps++;
            this.stats.comparisons++;

            if(left[i]<=right[j])
                this.array[k++]=left[i++];
            else
                this.array[k++]=right[j++];

            bars[k-1].style.height=this.array[k-1]+"px";
            this.updateStats();
            await this.sleep(200-this.speedSlider.value);
        }
        while(i<left.length){
            this.array[k]=left[i++];
            bars[k++].style.height=this.array[k-1]+"px";
        }
        while(j<right.length){
            this.array[k]=right[j++];
            bars[k++].style.height=this.array[k-1]+"px";
        }
    }

    async quickSort(low,high){
        if(low<high){
            let pi=await this.partition(low,high);
            await this.quickSort(low,pi-1);
            await this.quickSort(pi+1,high);
        }
    }

    async partition(low,high){
        let bars=document.getElementsByClassName("bar");
        let pivot=this.array[high],i=low-1;
        for(let j=low;j<high;j++){
            await this.waitPause();
            this.stats.steps++;
            this.stats.comparisons++;

            if(this.array[j]<pivot){
                i++;
                [this.array[i],this.array[j]]=
                [this.array[j],this.array[i]];
                bars[i].style.height=this.array[i]+"px";
                bars[j].style.height=this.array[j]+"px";
                this.stats.swaps++;
            }
            this.updateStats();
            await this.sleep(200-this.speedSlider.value);
        }
        [this.array[i+1],this.array[high]]=
        [this.array[high],this.array[i+1]];
        bars[i+1].style.height=this.array[i+1]+"px";
        bars[high].style.height=this.array[high]+"px";
        return i+1;
    }

    markSorted(){
        let bars=document.getElementsByClassName("bar");
        for(let bar of bars) bar.classList.add("sorted");
    }
}

new AlgoVisionUltra();
