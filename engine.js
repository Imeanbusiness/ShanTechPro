//Constants

const Constants = {
    REFERENCESIZE: 1920*1080, //1080p optimized

    WINDOWRESIZEINTERVAL: 500, //Resize every 0.5 seconds

    CANVASSIDELENGTH: 700, //sidelength of graph canvas

    BARSECTIONCONSTANT: 2 //Add 2 spacers on the side
}

const GRAPHCLASSES = {
    graphParent : "graph",

    graphTitle : "graphTitle",

    yAxisTitle: "yAxisTitle",

    yAxisLabels : "yAxisLabels",

    graphCanvas : "graphCanvas",

    graphSpacer : "graphSpacer",

    xAxisTitle : "xAxisTitle",

    xAxisLabels : "xAxisLabels",
}

const GRAPHSUBCLASSLIST = [

    "graphTitle",
    "yAxisTitle",
    "yAxisLabels",
    "graphCanvas",
    "graphSpacer",
    "xAxisTitle",
    "xAxisLabels"

] //in ORDER!

const COLORCYCLE = [

  "blue",
  "crimson",
  "purple",
  "gold",
  "teal",
  "hotpink",
  "forestgreen",
  "darkorange",
  "indigo",
  "coral",
  "royalblue",
  "fuchsia",
  "lime",
  "maroon",
  "navy",
  "magenta",
  "tomato",
  "turquoise",
  "rebeccapurple",
  "violet"

]; // IN ORDER TOO!!!


// Window Management


function resizeWindow() {
    let windowHeight = window.innerHeight;
    let windowWidth = window.innerWidth;

    let ZoomLevel = 1;
    ZoomLevel = Math.sqrt((windowHeight * windowWidth) / Constants.REFERENCESIZE);

    document.body.style.zoom = ZoomLevel;
}

setInterval(resizeWindow, Constants.WINDOWRESIZEINTERVAL);

resizeWindow();


// demoData

let demoData = {

    parentItem : "Employee",

    "Name": ["Adrian",
            "Boris",
            "Cherry",
            "Dennis",
            "Edith",
            "Frank",
            "George",
            "Honey",
            "Irene",
            "Jeremy",
            "Kat",
            "Lenon",
            "Mary",
            "Nathan",
            "Oscar",
            "Poppy",
            "Quinten",
            "Rey",
            "Shanvanth",
            "Timmy",
            "Ulysess",
            "Victoria",
            "Willbur",
            "Xavier",
            "Yvonne",
            "Zachary"],
    "Income": [91922,
            104658,
            49782,
            8540,
            39138,
            60587,
            136514,
            114973,
            101922,
            63671,
            43866,
            31158,
            12011,
            71330,
            14737,
            67670,
            85462,
            19226,
            144818,
            62395,
            13091,
            2692,
            95021,
            111978,
            41511,
            63935],
    "Department": ["Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Customer Support",
                "Accounting",
                "Customer Support",
                "Customer Support",
                "Accounting",
                "Management",
                "Dumbasses",
                "Accounting",
                "Management",
                "Accounting",
                "Management",
                "Dumbasses",
                "Accounting",
                "Management",
                "Dumbasses",
                "Accounting",
                "Dumbasses",
                "Accounting",
                "Customer Support"],
    "Approval of Congress": [4,
                        3,
                        3,
                        7,
                        4,
                        8,
                        3,
                        7,
                        2,
                        10,
                        10,
                        4,
                        10,
                        8,
                        6,
                        7,
                        7,
                        5,
                        9,
                        4,
                        9,
                        2,
                        1,
                        5,
                        6,
                        6],
    "Relationship Status": [
        "Single",
        "Dating",
        "Married",
        "Single",
        "Dating",
        "Single",
        "Dating",
        "Married",
        "Married",
        "Married",
        "Married",
        "Married",
        "Married",
        "Dating",
        "Dating",
        "Dating",
        "Dating",
        "Single",
        "Single",
        "Single",
        "Single",
        "Single",
        "Single",
        "Single",
        "Single",
        "Single"
    ]
}

// Engine

let graphRenderedTimes = 0;

function makeGraph(xAlignment, yAlignment, id) {
    const graphParent = document.createElement("div");

    graphParent.className = "graph bordered";
    graphParent.id= GRAPHCLASSES.graphParent + id;

    document.body.appendChild(graphParent);

    for (let i =0; i < GRAPHSUBCLASSLIST.length; i++) {

        let itemClass = GRAPHSUBCLASSLIST[i]
        const graphItem = document.createElement("div");

        graphItem.className = itemClass;
        graphItem.id = itemClass + id;

        //before addition conditionals

        if (itemClass == "graphCanvas") {

            graphItem.className = itemClass+" bordered";

            graphItem.style.justifyContent = xAlignment;

            graphItem.style.alignItems = yAlignment;
            
        }

        document.getElementById(GRAPHCLASSES.graphParent + id).appendChild(graphItem);

        //after addition conditionals

        if (itemClass.includes("AxisTitle")) {

            const label = document.createElement("h3");

            label.id = itemClass+ "Text" + id;

            document.getElementById(itemClass + id).appendChild(label);

            if (itemClass.includes("xAxis")) {
                
                document.getElementById(itemClass+ "Text" + id).innerHTML = "X Axis Title";

            } else {

                document.getElementById(itemClass+ "Text" + id).className = "rotated"

                document.getElementById(itemClass+ "Text" + id).innerHTML = "Y Axis Title";

            }


        }

        if (itemClass == "graphTitle") {

            const title = document.createElement("h2");

            title.id = itemClass+ "Text" + id;

            document.getElementById(itemClass + id).appendChild(title);

            document.getElementById(itemClass+ "Text" + id).innerHTML = "Graph Title";

        }

    }

}




// for 1 and 2 variable graphs

function renderGraph(type, data1, data2="null") { //logic + rendering

    switch (type) {
        case "bar":
            barGraph(data1, data2);
            break;
    }

}



//BAR GRAPH FUNCTION


function barGraph(data1, data2) {

    const myId = "No"+graphRenderedTimes;

    graphRenderedTimes++;
    

    let data1Names = [];
    let data1Counts = [];

    if (!(Object.hasOwn(demoData,data1))) {
        //console.log("Non existent data!");
        return;
    }
    
    for (let i = 0; i<demoData[data1].length; i++) {
        
        let item1 = demoData[data1][i];
        
        if (data1Names.includes(item1)) {
            
            data1Counts[data1Names.indexOf(item1)]++;
            
        } else {
            
            data1Names.push(item1);
            data1Counts.push(1);
            
        }
    }
    
    //console.log(data1Names);
    //console.log(data1Counts);
    
    
    dataSort(data1Names, data1Counts);

    if (data2 == "null") {
        
        const graphName = demoData.parentItem + " Count vs " + data1;

        //console.log(calculateBarWidth(data1Names.length));

        const graphSections = calculateBarWidth(data1Names.length);

        makeGraph("center", "end", myId);

        document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;  

        document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = demoData.parentItem;

        document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

        const graphDataDimensions = makeLines(data1Counts, myId);

        //console.log(graphDataDimensions)

        makeBars(myId, graphDataDimensions[0], graphDataDimensions[1], graphSections, data1Counts, data1Names);
    } else {

        if (!(Object.hasOwn(demoData,data2))) {
            //console.log("Non existent data!");
            return;
        }

        let data2Names = [];
        let data2Counts = [];

        
        for (let i = 0; i<demoData[data2].length; i++) {

            let item2 = demoData[data2][i];

            if (!data2Names.includes(item2)) {

                data2Names.push(item2);
                
            }
        

        }

        const rows = data2Names.length;
        const columns = data1Names.length;

        for (let i = 0; i < rows; i++) {

            data2Counts[i] = [];

            for (let j = 0; j < columns; j++) {

                data2Counts[i][j] = 0; 

            }
        }


        for (let i = 0; i<data2Names.length; i++) {

            const itemName = data2Names[i];

            for (let j = 0; j<demoData[data1].length; j++) {

                const compItem = demoData[data2][j]

                if (compItem == itemName) {
                    data2Counts[i][data1Names.indexOf(demoData[data1][j])]++
                }

            }
            
            
        

        }

        dataSort(data2Names, data2Counts);
        
        console.log(data2Names);
        console.log(data2Counts);
        

        const graphName = demoData.parentItem + " Count vs " + data1 +" & "+ data2;

        const graphSections = calculateBarWidth(data1Names.length);

        makeGraph("center", "end", myId);

        document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;  

        document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = demoData.parentItem;

        document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

        const graphDataDimensions = makeLines(data1Counts, myId, true);

        makeBars(myId, graphDataDimensions[0], graphDataDimensions[1], graphSections, data1Counts, data1Names, data2Counts, data2Names);


    }
}

function calculateBarWidth(count) {
    let trueCount = count+( (count+1)*0.5 /* add space between bars */ ) +Constants.BARSECTIONCONSTANT * 0.5;
    let section = Constants.CANVASSIDELENGTH / trueCount;

    graphSections = [section/2];

    for (let i = 0; i < count; i++) {
        graphSections.push(section/2);
        graphSections.push(section);
    }

    graphSections.push(section/2);
    graphSections.push(section/2); //Always add spacer at end

    return graphSections;

}

function makeBars(id, range, startingValue, graphSections, graphData1, graphData1Names, graphData2="null", graphData2Names="null") {

    const spacerWidth = graphSections[0];

    function makeBarSpacers(width, left, canvasID) {

        const spacer = document.createElement("div")

        spacer.className = "variablePosition"

        spacer.style.width = width+"px";
        spacer.style.height = Constants.CANVASSIDELENGTH + "px"
        spacer.style.left = left+"px";

        document.getElementById(GRAPHCLASSES.graphCanvas+canvasID).appendChild(spacer);
    }   

    function makeBarsData (width, left, canvasID, data, dataRange, dataStartingValue, color, bottom = "null") {

        const bar = document.createElement("div")

        bar.className = "variablePosition"

        bar.style.width = width+"px";
        bar.style.height = Constants.CANVASSIDELENGTH * ((data - dataStartingValue)/ dataRange) + "px"
        //console.log((data - dataStartingValue)/ dataRange);
        bar.style.left = left+"px";
        bar.style.backgroundColor = color;
        
        if (bottom!="null") {

            bar.style.bottom = bottom+"px";

        }

        document.getElementById(GRAPHCLASSES.graphCanvas+canvasID).appendChild(bar);

    }

    //console.log(spacerWidth);

    let leftValue = 0;

    let dataID = 0;

    let colorCycle = 0;


    for (let i = 0; i < graphSections.length; i++) {

        const sectionSize = graphSections[i];

        if (sectionSize == spacerWidth) {

            makeBarSpacers(spacerWidth, leftValue, id)

        } else {

            if (graphData2 == "null") {

                makeBarsData(sectionSize, leftValue, id, graphData1[dataID], range, startingValue, COLORCYCLE[colorCycle]);

            } else {

                let bottomValue = 0;

                for (let j = 0; j<graphData2Names.length; j++) {

                    const item2 = graphData2[j][dataID]
                    
                    console.log(dataID)
                    console.log(graphData2[j])

                    makeBarsData(sectionSize, leftValue, id, item2, range, startingValue, COLORCYCLE[j], bottomValue);

                    bottomValue += Constants.CANVASSIDELENGTH * ((item2)/ range);

                }

            }


            const labelDiv = document.createElement("div");

            labelDiv.className = "variablePosition xLabel";

            labelDiv.style.left = leftValue+"px";
            labelDiv.style.width = sectionSize+"px";
            labelDiv.style.height = "100px" 
            labelDiv.style.alignItems = "center";
            labelDiv.style.textAlign = "center";
            labelDiv.id = "xAxisLabel"+id+"Bar"+dataID;

            if ((Math.min(15, 150 / ((graphSections.length - 4)/2.2))) < 9) {
                //console.log("hey")
                labelDiv.style.overflowWrap = "break-word";
                labelDiv.style.wordBreak = "break-all";
            }

            document.getElementById(GRAPHCLASSES.xAxisLabels+id ).appendChild(labelDiv);

            const label = document.createElement("p");

            label.innerHTML = graphData1Names[dataID];
            label.style.fontSize = Math.min(15, 150 / ((graphSections.length - 4)/2.2))+"px";
            
            document.getElementById("xAxisLabel"+id+"Bar"+dataID).appendChild(label);

            colorCycle = colorCycleCheck(colorCycle);
            dataID++;

        }

        leftValue+=sectionSize;

    }

}















//REUSABLE FUNCTIONS

function makeLines(dataCounts, id, isData2=false) {

    //calculate lines

    const lines = 10;

    let startValue  = 0;
    let maxValue = Math.max(...dataCounts);
    let minValue = Math.min(...dataCounts);

    
    if (minValue >= (0.6 * maxValue) && !isData2) { //60% bar, too close to top for min.
        
        startValue = Math.floor(0.4 * maxValue);
        
    }
    //console.log(startValue);

    lineInterval = Math.ceil((maxValue - startValue)/ 8);

    if (lineInterval < 1) lineInterval = 1;



    for (i = 0; i < 10; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.bottom = (i * Constants.CANVASSIDELENGTH / 10) + "px";
        newLabel.innerHTML = (startValue + i*lineInterval);

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       
        const newLine = document.createElement("div");

        newLine.className = "graphLine variablePosition";
        newLine.style.bottom = (i * Constants.CANVASSIDELENGTH / 10) + "px";
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
        

    }

    return [(lineInterval) * 10, startValue];

}

function dataSort(dataNames, dataNumbers) {

    const originalNames = [...dataNames];
    let sortedNames = dataNames;
    let isNumber = true;

    for (let i = 0; i < sortedNames.length; i++) { 

        try {

            filler = sortedNames[i] / 1;
            //console.log(filler);

            if (Number.isNaN(filler)) {
                isNumber = false;
            }

        } catch (e) {
            isNumber = false;
        }
    }

    if (isNumber) {
        sortedNames.sort((a, b) => a - b);
    } else {
        sortedNames.sort((a, b) => a.localeCompare(b));
    }

    const originalNumbers = [...dataNumbers];
    let sortedNumbers = dataNumbers;

    for (let i = 0; i < originalNames.length; i++) { 

        newIndex = sortedNames.indexOf(originalNames[i]);

        sortedNumbers[newIndex] = originalNumbers[i];

    }


    //console.log(isNumber);
    //console.log(sortedNames);

    return;

}

function colorCycleCheck(count) {
    if (count >= COLORCYCLE.length-1) { //the maximum
        return 0;
    } else {
        return count+1;
    }
}

//init code

renderGraph("bar","Department")
renderGraph("bar","Relationship Status", "Department")