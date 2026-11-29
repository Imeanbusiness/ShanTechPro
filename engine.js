//Constants

let Constants = {

    //Modify constants based on your project!

    REFERENCESIZE: 1920*1080, //1080p optimized. Scheduled to remove.

    WINDOWRESIZEINTERVAL: 500, //Resize every 0.5 seconds

    CANVASWIDTH: 575, //sidelength of graph canvas. Modify to your liking.

    CANVASHEIGHT: 575, //sidelength of graph canvas. Modify to your liking.

    BARSECTIONCONSTANT: 2, //Add 2 spacers on the side. DO NOT MODIFY!

    SIGFIGCONSTANT: 3, // set sig figs as 3 by default. 3 is recommended for scatterplots. Modify to your liking. Set to 0 if you don't use it.

    DECIMALPLACESCONSTANT: 3, // turns on if sig figs are off. Uses rounding for your graphs instead.

    DISTRIBUTIONZVALUES: 4, // set Z values!
 
    AXISLINES: 11, // set axis lines. Some graphs will override this.

    SORT: true, //true if data should be alphabetically sorted, or if it should be first come first serve.

    RAW: true, //assumes the data is raw and counts each point if true. Is considered processed if false.

    ADJUSTEDSCATTERPLOTS: true, //adjusts the first value on the scatterplot to be closer to the set minimum

    LINEOFBESTFIT: true, //adds a line of best fit to the scatterplot

    CUSTOMNAME: "null"

}

const GraphDefaults = {

    SIDELENGTH: 700,

    PARENTSIDELENGTH: 900,

    GRAPHTITLEHEIGHT: 65,

    AXISTITLEVARIABLESIZE: 40,

    DEFAULTXLABELSHEIGHT: 50,

    DEFAULTYLABELSWIDTH: 50,

    GRAPHPADDING: 25,

    PFONTSIZE: 16,

    H1FONTSIZE: 60,

    H2FONTSIZE: 35,

    H3FONTSIZE: 25,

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
  "brown",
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
  "violet",
  "grey",
  "black",
  "lightpink",
  "burlywood",
  "cyan"

]; // IN ORDER TOO!!!

let SUPPORTEDGRAPHS = [

    "bar",
    "scatterplot",
    "pie",
    "ogive",
    "normalDistribution",
    "histogram",
    "dotPlot",
    "boxPlot",
    "line",
    "frequencyPolygon",
    "funnel",
    "correlationHeatmap"

];

let GRAPHRAWINPUTS = [

    ["radio", "radio", "none"],
    ["radio", "radio", "radio"],
    ["radio", "none", "none"],
    ["radio", "text", "none"],
    ["radio", "none", "none"],
    ["radio", "text", "none"],
    ["radio", "radio", "none"],
    ["radio", "radio", "none"],
    ["radio", "radio", "none"],
    ["radio", "text", "none"],
    ["radio", "none", "none"],
    ["checkbox", "none", "none"]

]

let GRAPHPROCESSEDINPUTS = [

    ["radio", "radio", "none"],
    ["radio", "radio", "radio"],
    ["radio", "none", "none"],
    ["radio", "text", "none"],
    ["radio", "none", "none"],
    ["radio", "text", "none"],
    ["radio", "radio", "none"],
    ["radio", "radio", "none"],
    ["radio", "radio", "none"],
    ["radio", "text", "none"],
    ["radio", "radio", "none"],
    ["checkbox", "none", "none"]

]

let GRAPHRAWHEADERS = [

    ["Category", "Stack On", "N/A"],
    ["X Axis", "Y Axis", "Category"],
    ["Category", "N/A", "N/A"],
    ["Numbers", "Classes", "N/A"],
    ["Numbers", "N/A", "N/A"],
    ["Numbers", "Classes", "N/A"],
    ["Category", "Numbers", "N/A"],
    ["Category", "Numbers", "N/A"],
    ["X Axis", "Y Axis", "N/A"],
    ["Numbers", "Classes", "N/A"],
    ["Category", "N/A", "N/A"],
    ["Numbers (>1)", "N/A", "N/A"]





]

let GRAPHPROCESSEDHEADERS = [

    ["Category", "Counts", "N/A"],
    ["X Axis", "Y Axis", "Category"],
    ["Category", "Counts", "N/A"],
    ["Numbers", "Classes", "N/A"],
    ["Numbers", "N/A", "N/A"],
    ["Numbers", "Classes", "N/A"],
    ["Category", "Numbers", "N/A"],
    ["Category", "Numbers", "N/A"],
    ["X Axis", "Y Axis", "N/A"],
    ["Numbers", "Classes", "N/A"],
    ["Category", "Counts", "N/A"],
    ["Numbers (>1)", "N/A", "N/A"]





]



const SUPPORTEDGRAPHNAMES = dataSort([

    "Bar",
    "Scatterplot",
    "Pie",
    "Ogive",
    "Normal Distribution",
    "Histogram",
    "Dot Plot",
    "Box Plot",
    "Line",
    "Frequency Polygon",
    "Funnel",
    "Correlation Heatmap"

], SUPPORTEDGRAPHS);

dataSort([

    "Bar",
    "Scatterplot",
    "Pie",
    "Ogive",
    "Normal Distribution",
    "Histogram",
    "Dot Plot",
    "Box Plot",
    "Line",
    "Frequency Polygon",
    "Funnel",
    "Correlation Heatmap"

], GRAPHRAWHEADERS)

dataSort([

    "Bar",
    "Scatterplot",
    "Pie",
    "Ogive",
    "Normal Distribution",
    "Histogram",
    "Dot Plot",
    "Box Plot",
    "Line",
    "Frequency Polygon",
    "Funnel",
    "Correlation Heatmap"

], GRAPHPROCESSEDHEADERS)

dataSort([

    "Bar",
    "Scatterplot",
    "Pie",
    "Ogive",
    "Normal Distribution",
    "Histogram",
    "Dot Plot",
    "Box Plot",
    "Line",
    "Frequency Polygon",
    "Funnel",
    "Correlation Heatmap"

], GRAPHRAWINPUTS)

dataSort([

    "Bar",
    "Scatterplot",
    "Pie",
    "Ogive",
    "Normal Distribution",
    "Histogram",
    "Dot Plot",
    "Box Plot",
    "Line",
    "Frequency Polygon",
    "Funnel",
    "Correlation Heatmap"

], GRAPHPROCESSEDINPUTS)



// Window Management + Graphics Management


function resizeWindow() {
    let windowHeight = window.innerHeight;
    let windowWidth = window.innerWidth;

    let ZoomLevel = 1;
    ZoomLevel = Math.sqrt((windowHeight * windowWidth) / Constants.REFERENCESIZE);

    document.body.style.zoom = ZoomLevel;
}

let graphicsSettings = {
    "DISTRIBUTIONLINES" : Constants.CANVASWIDTH / 5
}

//setInterval(resizeWindow, Constants.WINDOWRESIZEINTERVAL);

//resizeWindow();


function setGraphicsMode(mode) {

    switch (mode) {

        case "low":

            graphicsSettings["DISTRIBUTIONLINES"] = Constants.CANVASWIDTH / 20;
            break;
        
        case "medium":

            graphicsSettings["DISTRIBUTIONLINES"] = Constants.CANVASWIDTH / 5;
            break;

        case "high":

            graphicsSettings["DISTRIBUTIONLINES"] = Constants.CANVASWIDTH;
            break;

        case "ultra":

            graphicsSettings["DISTRIBUTIONLINES"] = Constants.CANVASWIDTH * 5;
            break;

    }




}


setGraphicsMode("ultra");



// demoData

let demoData = {

    parentItem : "Student",

    "Name" : ["Gloria", "Terry", "Bill", "Cindy", "Maria", "Kayla", "Amalya", "Ava", "Ingrid", "Quinton", "Charles", "Faith", "Ursulla", "Howard", "Doris", "Natalie", "Eron", "Yvonne", "Oscar", "Zay", "Willis", "Boris", "Rainier", "Darren", "Serena", "Victor", "Perry", "Jeremy", "Leila", "Xavier"],

    "Limits Test Score" : [20, 24, 21, 32, 49, 42, 38, 35, 38, 25, 49, 66, 40, 72, 70, 65, 68, 65, 99, 85, 88, 68, 89, 73, 97, 91, 97, 86, 97, 100],

    "Derivatives Test Score" : [8, 27, 20, 17, 26, 26, 42, 17, 40, 34, 37, 42, 46, 54, 68, 65, 62, 60, 75, 82, 68, 68, 70, 87, 76, 72, 100, 81, 88, 100],

    "Integrals Test Score" : [15, 16, 23, 32, 25, 29, 40, 41, 31, 39, 36, 56, 61, 44, 60, 68, 66, 72, 61, 71, 89, 91, 85, 94, 87, 92, 86, 98, 100, 100],

    "Infinite Series Test Score" : [26, 22, 35, 31, 35, 40, 25, 59, 49, 59, 42, 55, 72, 61, 55, 82, 85, 87, 55, 74, 76, 100, 92, 91, 85, 100, 75, 100, 100, 91],

    "Days Missed" : [0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 5, 0, 0, 7, 5, 7, 0, 0, 0, 6, 0, 8, 5, 4, 0, 4, 0, 0, 10, 0],

    "Average Test Score" : [18, 23, 25, 28, 34, 35, 37, 38, 40, 40, 41, 55, 55, 58, 64, 70, 71, 71, 73, 78, 81, 82, 84, 87, 87, 89, 90, 92, 97, 98],

    "Work Ethic" : ["G", "G", "G", "G", "G", "G", "G", "B", "G", "G", "S", "G", "G", "S", "G", "B", "G", "G", "B", "B", "G", "S", "G", "G", "G", "G", "B", "G", "B", "G"],

    "Grade" : [12, 12, 12, 10, 11, 10, 12, 12, 12, 12, 12, 10, 10, 12, 10, 12, 12, 11, 11, 10, 11, 11, 10, 11, 11, 12, 12, 11, 12, 12],

    "Gender" : ["Female", "Male", "Male", "Female", "Female", "Female", "Female", "Female", "Female", "Male", "Male", "Female", "Female", "Male", "Female", "Female", "Female", "Male", "Male", "Male", "Male", "Male", "Male", "Female", "Male", "Male", "Female", "Male", "Female", "Male"],

    "Age" : [17, 17, 17, 16, 17, 15, 18, 17, 18, 18, 18, 15, 16, 17, 15, 17, 17, 16, 16, 15, 17, 16, 15, 16, 16, 17, 17, 17, 18, 17],

    "Assignments Missed" : [0, 2, 0, 0, 0, 0, 0, 0, 0, 3, 0, 1, 2, 3, 0, 0, 2, 0, 0, 0, 0, 0, 0, 3, 0, 0, 3, 0, 2, 0],

    "Letter Grade" : ["F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "C-", "C-", "C-", "C", "C+", "C+", "C+", "B", "B", "B", "B", "B", "A", "A", "A", "A", "A", "A", "A"]

}

let processedDemoData = {

    
    parentItem : "Student",

    "Name" : ["Gloria", "Terry", "Bill", "Cindy", "Maria", "Kayla", "Amalya", "Ava", "Ingrid", "Quinton", "Charles", "Faith", "Ursulla", "Howard", "Doris", "Natalie", "Eron", "Yvonne", "Oscar", "Zay", "Willis", "Boris", "Rainier", "Darren", "Serena", "Victor", "Perry", "Jeremy", "Leila", "Xavier"],

    "Limits Test Score" : [20, 24, 21, 32, 49, 42, 38, 35, 38, 25, 49, 66, 40, 72, 70, 65, 68, 65, 99, 85, 88, 68, 89, 73, 97, 91, 97, 86, 97, 100],

    "Derivatives Test Score" : [8, 27, 20, 17, 26, 26, 42, 17, 40, 34, 37, 42, 46, 54, 68, 65, 62, 60, 75, 82, 68, 68, 70, 87, 76, 72, 100, 81, 88, 100],

    "Integrals Test Score" : [15, 16, 23, 32, 25, 29, 40, 41, 31, 39, 36, 56, 61, 44, 60, 68, 66, 72, 61, 71, 89, 91, 85, 94, 87, 92, 86, 98, 100, 100],

    "Infinite Series Test Score" : [26, 22, 35, 31, 35, 40, 25, 59, 49, 59, 42, 55, 72, 61, 55, 82, 85, 87, 55, 74, 76, 100, 92, 91, 85, 100, 75, 100, 100, 91],

    "Days Missed" : [0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 5, 0, 0, 7, 5, 7, 0, 0, 0, 6, 0, 8, 5, 4, 0, 4, 0, 0, 10, 0],

    "Average Test Score" : [18, 23, 25, 28, 34, 35, 37, 38, 40, 40, 41, 55, 55, 58, 64, 70, 71, 71, 73, 78, 81, 82, 84, 87, 87, 89, 90, 92, 97, 98],

    "Letter Grade" : ["A", "B", "C+", "C", "C-", "F"],

    "Letter Grade Counts" : [7, 5, 3, 1, 3, 11],

    "Grade" : [10, 11, 12],

    "Grade Counts" : [7, 8, 15],

    "Age" : [15, 16, 17, 18],

    "Age Counts" : [5, 7, 13, 5],

    "Gender" : ["Male", "Female"],

    "Gender Counts" : [15, 15]

}

let parentData = demoData;

let targetDiv = "body";

function setParentData(targetData) {

    parentData = targetData;

}

function setParentItem(newParentItem) {

    parentData.parentItem = newParentItem;

}

function setTargetDiv(newTargetDiv) {

    targetDiv = newTargetDiv;

}



function setSetting(settingName, settingValue) {

    Constants[settingName] = settingValue;

}




//##################
// High Level Engine
//##################






let graphRenderedTimes = 0;

function makeGraph(xAlignment, yAlignment, id) {
    const graphParent = document.createElement("svg");


    graphParent.className = "graph bordered";
    graphParent.id= GRAPHCLASSES.graphParent + id;

    graphParent.style.height = Constants.CANVASHEIGHT + (Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) * (GraphDefaults.PARENTSIDELENGTH - GraphDefaults.SIDELENGTH) + "px";

    

    graphParent.style.width = Constants.CANVASWIDTH + (Constants.CANVASWIDTH / GraphDefaults.SIDELENGTH) * (GraphDefaults.PARENTSIDELENGTH - GraphDefaults.SIDELENGTH) + "px";

    graphParent.style.paddingTop = (GraphDefaults.GRAPHPADDING * (Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH)) + "px";
    graphParent.style.paddingBottom = (GraphDefaults.GRAPHPADDING * (Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH)) + "px";
    graphParent.style.paddingLeft = (GraphDefaults.GRAPHPADDING * (Constants.CANVASWIDTH / GraphDefaults.SIDELENGTH)) + "px";
    graphParent.style.paddingRight = (GraphDefaults.GRAPHPADDING * (Constants.CANVASWIDTH / GraphDefaults.SIDELENGTH)) + "px";

    if (targetDiv == "body") document.body.appendChild(graphParent);
    else document.getElementById(targetDiv).appendChild(graphParent);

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

            graphItem.style.height = Constants.CANVASHEIGHT + "px";

            graphItem.style.width = Constants.CANVASWIDTH + "px";
            
        }

        if (itemClass.includes("Labels")) {

            if (itemClass.includes("xAxis")) {

                graphItem.style.width = Constants.CANVASWIDTH + "px";

                graphItem.style.height = GraphDefaults.DEFAULTXLABELSHEIGHT * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

            } else {

                graphItem.style.height = Constants.CANVASHEIGHT + "px";

                graphItem.style.width = (GraphDefaults.DEFAULTYLABELSWIDTH * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2))) + "px";


            }


        }



        document.getElementById(GRAPHCLASSES.graphParent + id).appendChild(graphItem);

        //after addition conditionals



        if (itemClass.includes("AxisTitle")) {

            const label = document.createElement("h3");

            label.id = itemClass+ "Text" + id;

            
            document.getElementById(itemClass + id).appendChild(label);
            
            if (itemClass.includes("xAxis")) {

                document.getElementById(itemClass+ "Text" + id).style.fontSize = GraphDefaults.H3FONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

                document.getElementById(itemClass+ id).style.width = Constants.CANVASWIDTH + "px";
                
                document.getElementById(itemClass+ "Text" + id).innerHTML = "X Axis Title";


            } else {

                document.getElementById(itemClass+ "Text" + id).style.fontSize = GraphDefaults.H3FONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

                document.getElementById(itemClass + id).style.height = Constants.CANVASHEIGHT + "px";

                document.getElementById(itemClass+ "Text" + id).className = "rotated"

                document.getElementById(itemClass+ "Text" + id).innerHTML = "Y Axis Title";


            }


        }

        if (itemClass == "graphTitle") {

            const title = document.createElement("h2");

            
            document.getElementById(itemClass + id).style.width = Constants.CANVASWIDTH + "px";

            document.getElementById(itemClass + id).style.height = GraphDefaults.GRAPHTITLEHEIGHT * findHeightGraphScale() + "px";
            
            title.id = itemClass+ "Text" + id;
        
            document.getElementById(itemClass + id).appendChild(title);
            
            document.getElementById(itemClass+ "Text" + id).style.fontSize = GraphDefaults.H2FONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";
            
            document.getElementById(itemClass+ "Text" + id).innerHTML = "Graph Title";


        }

    }

    successfulGraph = true;

}

function destroyGraph(id) { 

    if (successfulGraphIds.includes(id)) {


        try{
    
            document.getElementById("graph"+id).remove(); //id is always No + graph number
    
            successfulGraphIds.splice(successfulGraphIds.indexOf(id), 1);
            
        } catch {
            
            
        }

    }


}

let successfulGraph = false;

let successfulGraphIds = [""];

// for 1 and 2 variable graphs

function renderGraph(type, data1, data2="null", data3="null") { //logic + rendering

    successfulGraph = false;

    if (data1 === null || data1 == "null") return;


    switch (type) {
        case "bar":
            barGraph(data1, data2);
            break;
        case "scatterplot":
            scatterplotGraph(data1, data2, data3);
            break;
        case "pie":
            pieGraph(data1, data2);
            break;
        case "ogive":
            ogiveGraph(data1, data2);
            break;
        case "normalDistribution":
            normalDistributionGraph(data1);
            break;
        case "histogram":
            histogramGraph(data1, data2);
            break;
        case "dotPlot":
            dotPlotGraph(data1, data2);
            break;
        case "boxPlot":
            boxPlotGraph(data1, data2);
            break;
        case "line":
            lineGraph(data1, data2);
            break;
        case "frequencyPolygon":
            frequencyPolygonGraph(data1, data2);
            break;
        case "funnel":
            funnelGraph(data1, data2);
            break;
        case "correlationHeatmap":
            correlationHeatmapGraph(data1);
            break;
        default:
            break;
    }

    if (successfulGraph) successfulGraphIds.push("No"+(graphRenderedTimes-1));

}



//SPECIFIC GRAPH FUNCTION


function barGraph(data1, data2) {

    const myId = "No"+graphRenderedTimes;

    graphRenderedTimes++;
    

    let data1Names = [];
    let data1Counts = [];

    if (verifyData(parentData, data1) == false) {
        return;
    }
    
    countData(data1, data1Names, data1Counts);
    
    
    dataSort(data1Names, data1Counts);

    if (!Constants.RAW) {

        let dummyData = [];
        data1Counts = [];
        data1Names = [];

        if (verifyData(parentData, data2) == false) {
            return;
        }

        forceCountData(data2, data1Counts);

        countData(data1, data1Names, dummyData);

        graphName = data1 + " vs " + data2

    }

    if (data2 == "null" || !Constants.RAW) {
        
        let graphName = parentData.parentItem + " Count vs " + data1;

        const graphSections = calculateBarWidth(data1Names.length);

        makeGraph("center", "end", myId);

        
        document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";
        
        if (!Constants.RAW){
            
            document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = data2;
            
            graphName = data1 + " vs " + data2;
            
        }
        
        document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;  

        document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

        const graphDataDimensions = makeLinesY(data1Counts, myId);

        makeBars(myId, graphDataDimensions[0], graphDataDimensions[1], graphSections, data1Counts, data1Names);
    } else {

        if (verifyData(parentData, data2) == false) {
            return;
        }

        let data2Names = [];
        let data2Counts = [];

        
        for (let i = 0; i<parentData[data2].length; i++) {

            let item2 = parentData[data2][i];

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

            for (let j = 0; j<parentData[data1].length; j++) {

                const compItem = parentData[data2][j]

                if (compItem == itemName) {
                    data2Counts[i][data1Names.indexOf(parentData[data1][j])]++
                }

            }
            
            
        

        }

        dataSort(data2Names, data2Counts);
        
        

        const graphName = parentData.parentItem + " Count vs " + data1 +" & "+ data2;

        const graphSections = calculateBarWidth(data1Names.length);

        makeGraph("center", "end", myId);

        
        document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;  
        
        document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";
        
        document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;
        
        makeLegends(data2Names, myId);
        
        const graphDataDimensions = makeLinesY(data1Counts, myId, true);

        makeBars(myId, graphDataDimensions[0], graphDataDimensions[1], graphSections, data1Counts, data1Names, data2Counts, data2Names);


    }

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  

    

}

function scatterplotGraph(data2, data1 , data3) {

    const myId = "No"+graphRenderedTimes;
    
    graphRenderedTimes++;

    let data1Names = [];
    let data2Names = [];
    let data3Names = [];

    if (data2=="null") return; 

    if (!(verifyData(parentData, data1) && verifyData(parentData, data2))) return;

    makeGraph("start", "end", myId);

    data1Names = [...parentData[data1]];

    data2Names = [...parentData[data2]];

    if (!(verifyInt(data1Names) && verifyInt(data2Names))) {
        return;
    }

    if (data3!="null") {

        if (!(verifyInt(data3Names))) {
            return;
        } else {
            data3Dummy = [];
            countData(data3, data3Names, data3Dummy);
            dataSort(data3Names, data3Dummy);
        }

    }
    
    const ScatterCycle = assignColors(data3Names);

    const graphName = parentData.parentItem+"'s "+data1+ " vs "+data2;

    const maxY = makeLinesY(data1Names, myId, false, "scatter");

    const maxX = makeLinesX(data2Names, myId, false, "scatter");

    //draw points next and finish up


    const yRange = maxY[0] - maxY[1];

    const xRange = maxX[0] - maxX[1];

    
    let colorCycle = 0;

    for (let i = 0; i< data1Names.length; i++) {

        const point = document.createElement("div");
        
        point.className = "graphPoint variablePosition";

        point.style.left = Constants.CANVASWIDTH * ((data2Names[i] - maxX[1]) / maxX[0]) + "px";

        point.style.bottom = Constants.CANVASHEIGHT * ((data1Names[i] - maxY[1]) / maxY[0]) + "px";


        if (data3 != "null") { 
            point.style.backgroundColor = ScatterCycle[data3Names.indexOf(parentData[data3][i])];

            colorCycle = colorCycleCheck(colorCycle);
        }

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(point);

    }

    //line of best fit

    if (Constants.LINEOFBESTFIT) {


        let slope = (calculateCorrelationCoefficient(data2Names, data1Names) * ((calculateStandardDeviation(data1Names) / maxY[0]) / (calculateStandardDeviation(data2Names) / maxX[0])));
    
        if ((calculateStandardDeviation(data1Names) / maxY[0]) / (calculateStandardDeviation(data2Names) / maxX[0]) > 1) {
    
            slope = 1 / (calculateCorrelationCoefficient(data2Names, data1Names) * ((calculateStandardDeviation(data2Names) / maxX[0]) / (calculateStandardDeviation(data1Names) / maxY[0])));
    
        }
    
    
        xMean = sumData(data2Names) / data2Names.length;
    
        yMean = sumData(data1Names) / data1Names.length;
    
        const lineStartingY = ((yMean - maxY[1]) / maxY[0] - slope * (xMean - maxX[1]) / maxX[0]) * Constants.CANVASHEIGHT; //yi + M(-xi)
    
    
        const lineEndingY = (slope * ((maxX[0] - xMean + maxX[1]) / maxX[0]) + (yMean - maxY[1]) / maxY[0]) * Constants.CANVASHEIGHT; //yi + M(maxX-xi)
    
    
        let differenceY = lineEndingY - lineStartingY //maxX[1] is ALWAYS 0 on this kind of scatterplot.
    
        const middleYValue = lineStartingY + differenceY / 2;
    
        const rotationAngle = -Math.atan(differenceY / Constants.CANVASWIDTH);
        
        const lineLength = Math.sqrt(differenceY ** 2 + Constants.CANVASWIDTH ** 2); // makes sure correlation line always fits.
    
        const correlationLine = document.createElement("div");
    
        makeNoOverflowSection(myId);
    
        correlationLine.className = "variablePosition graphableLine";
    
        correlationLine.style.width = lineLength + "px";
    
        correlationLine.style.bottom = middleYValue + "px";
    
        correlationLine.style.left = Constants.CANVASWIDTH / 2 + "px";
    
        correlationLine.style.transform = "translate(-50%, -50%) rotate(" + rotationAngle + "rad)";
    
        correlationLine.style.backgroundColor = "#222222";
    
        correlationLine.style.height = "3px";
    
        correlationLine.style.zIndex = "-5";
    
        document.getElementById(GRAPHCLASSES.graphCanvas+"noOverflow"+myId).appendChild(correlationLine);


    }


    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;  

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data2;

    if (data3 != "null") {
        makeLegends(data3Names, myId);
    }

    
    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  
    
}

function pieGraph(data1, data2) {
    //if (data2 != "null") return;

    const myId = "No"+graphRenderedTimes;

    graphRenderedTimes++;
    

    let data1Names = [];
    let data1Counts = [];

    if (verifyData(parentData, data1) == false) {
        return;
    }

    let graphName = parentData.parentItem + " Count vs " + data1;
    
    countData(data1, data1Names, data1Counts);

    if (!Constants.RAW) {

        let dummyData = [];
        data1Counts = [];
        data1Names = [];

        if (verifyData(parentData, data2) == false) {
            return;
        }

        forceCountData(data2, data1Counts);

        countData(data1, data1Names, dummyData);

        graphName = data1 + " vs " + data2

    }

    dataSort(data1Names, data1Counts);

    const data1Total = sumData(data1Counts);


    
    
    makeGraph("center", "center", myId);
    
    const pieChart = document.createElement("div");
    
    pieChart.className = "pieChart";

    const findDimensions = Math.min(Constants.CANVASHEIGHT, Constants.CANVASWIDTH);

    pieChart.style.height = findDimensions + "px";
    pieChart.style.width = findDimensions + "px";

    let dataAssignedColors = [];
    
    let currentDeg = 0; 

    let colorCycle = 0;

    let conicGradient = "conic-gradient(";

    for (let i = 0; i < data1Counts.length; i++) {

        oldDeg = currentDeg

        currentDeg += (data1Counts[i] / data1Total) * 360;

        conicGradient += COLORCYCLE[colorCycle]+" "+oldDeg+"deg "+currentDeg+"deg";
    
        colorCycle = colorCycleCheck(colorCycle);

        if (i == data1Counts.length-1) { //last Item
            conicGradient += ")"
        } else {
            conicGradient += ", "
        }
    
    }

    pieChart.style.background = conicGradient;

    document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(pieChart);

    makePieLabels(findDimensions, data1Names, data1Counts, myId);

    document.getElementById(GRAPHCLASSES.graphCanvas+myId).className = "graphCanvas";

    

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle + myId).remove();

    document.getElementById(GRAPHCLASSES.yAxisLabels + myId).remove();

    document.getElementById(GRAPHCLASSES.graphSpacer + myId).remove();

    document.getElementById("graph"+myId).style.gridTemplate = `
    "title"
    "graphCanvas"
    "xlabels"
    "xaxis"
    `

    document.getElementById("graph"+myId).style.justifyContent = "center";

    //document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem;

    makeLegends(data1Names, myId);

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  

}

function ogiveGraph(data1, data2) {

    //in this case, data2 will represent how many classes we have. So, this function will have a unique Y-Axis Line Rendering function

    const myId = "No" + graphRenderedTimes;

    
    graphRenderedTimes++;
    
    if (data2=="null" || !Number.isInteger(data2) || data2 < 1 || !verifyData(parentData, data1)) return;
    
    data1Counts = [];
    data1Names = [];
    
    countData(data1, data1Names, data1Counts);
    
    if (verifyInt(data1Names) == false) return;
    
    const graphName = parentData.parentItem + " Count vs " + data1;

    const dataSum = sumData(data1Counts);

    dataSort(data1Names, data1Counts);

    const maxValue = Math.max(...data1Names);

    const minValue = Math.min(...data1Names);

    const classWidth = (maxValue - minValue) / data2;

    let classNames = [];

    for (let i = 0; i < data2+1; i++) { //+1 because we want it to end at the max value.

        classNames.push(minValue + (i * classWidth));

    }

    const interval = Math.round(classNames[1] - classNames[0], 0);

    makeGraph("end", "end", myId);

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";

    if (!Constants.RAW) document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = data2;

    const yMaxPoint = ogiveLines(classNames, dataSum, myId);

    const xTotalPoints = data2+2;

    let currentCount = 0;

    let lastX = 0;

    let lastY = 0;

    for (let i = 0; i < xTotalPoints; i++) {
        

        for (let j = 0; j < data1Names.length; j++) {
            try {


                if (data1Names[j] >= classNames[i-2] && data1Names[j] < classNames[i-1]) {
                    currentCount+=data1Counts[j];
                }

            } catch {

            }

        }

        const point = document.createElement("div");

        point.className = "variablePosition graphPoint";

        const currentX = i/xTotalPoints * Constants.CANVASWIDTH;

        const currentY = (Constants.CANVASHEIGHT) * (currentCount / yMaxPoint);

        point.style.left = currentX+"px";

        point.style.bottom = currentY+"px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(point);

        if (i != 0) {

            const line = document.createElement("div");

            line.className = "variablePosition graphableLine";

            line.style.left = ((lastX+currentX) / 2) +"px"

            line.style.bottom = ((lastY+currentY) / 2) +"px"

            let dx = (currentX - lastX);

            let dy = (currentY - lastY);

            line.style.width = Math.sqrt(dx*dx + dy*dy) + "px";

            const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

            line.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(line);

        }

        lastX = currentX;

        lastY = currentY;

        if (i == xTotalPoints - 1) { // last Item!
            currentCount += data1Counts[data1Names.indexOf(maxValue)];

            const finalX = (i+1)/xTotalPoints * Constants.CANVASWIDTH;

            const finalY = (Constants.CANVASHEIGHT) * (currentCount / yMaxPoint); 

            const newLine = document.createElement("div");

            newLine.className = "variablePosition graphableLine";

            newLine.style.left = ((lastX+finalX) / 2) +"px"

            newLine.style.bottom = ((lastY+finalY) / 2) +"px"

            dx = (finalX - lastX);

            dy = (finalY - lastY);

            newLine.style.width = Math.sqrt(dx*dx + dy*dy) + "px";



            const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

            newLine.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(newLine);

            const finalPoint = document.createElement("div");

            finalPoint.className = "variablePosition graphPoint";

            finalPoint.style.left = finalX+"px";

            finalPoint.style.bottom = finalY+"px";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(finalPoint);
        }

    }

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  


}




function normalDistributionGraph(data1) {

    const myId = "No" + graphRenderedTimes;

    graphRenderedTimes++;
    
    if (!verifyData(parentData, data1)) return;

    data1Counts = [];
    data1Names = parentData[data1];
    
    if (verifyInt(data1Names) == false) return;
    
    const graphName = parentData.parentItem + " Count vs " + data1;

    const average = parseFloat(dataAverage(data1Names).toPrecision(Constants.SIGFIGCONSTANT));

    
    const standardDeviation = parseFloat(calculateStandardDeviation(data1Names).toPrecision(Constants.SIGFIGCONSTANT));

    const xAxisLines = Constants.DISTRIBUTIONZVALUES * 2;

    makeGraph("end", "end", myId);

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";

    const maxY = data1Names.length; //0.4, or 40% is normally the max value on the standard graph

    const paramY = [0, maxY];

    const maxX = (average + standardDeviation * 4).toFixed(2);

    const minX = (average - standardDeviation * 4).toFixed(2);


    const graphDimensions = normalDistributionLines(paramY, [minX, maxX], myId, xAxisLines);

    const trueMaxY = graphDimensions[2];

    const trueMinX = graphDimensions[0];

    const trueMaxX = graphDimensions[1];

    const graphPointsCount = graphicsSettings["DISTRIBUTIONLINES"];

    const graphPointInterval = (trueMaxX - trueMinX) / graphPointsCount

    for (let i = - graphPointsCount/2; i < graphPointsCount / 2; i++) { //140 graph points
        
        const line = document.createElement("div");

        const xValue1 = (- (i - 0.5) / (graphPointsCount)) * xAxisLines;

        const xValue2 = ( - (i + 0.5) / (graphPointsCount)) * xAxisLines;

        const trueXValue = (xValue1+xValue2) / 2;

        const yValue1 = (Math.E ** -( (1/2) * ((xValue1)) ** 2)) / (Math.sqrt(2*Math.PI)) * (maxY / trueMaxY) * Constants.CANVASHEIGHT;

        const yValue2 = (Math.E ** -( (1/2) * ((xValue2)) ** 2)) / (Math.sqrt(2*Math.PI)) * (maxY / trueMaxY) * Constants.CANVASHEIGHT;

        const trueYValue = (Math.E ** -( (1/2) * ((trueXValue)) ** 2)) / (Math.sqrt(2*Math.PI)) * (maxY / trueMaxY) * Constants.CANVASHEIGHT;

        const dy = yValue2 - yValue1;
        
        const dx = Constants.CANVASWIDTH / graphPointsCount;

        line.className = "variablePosition graphableLine";

        line.style.width = Math.sqrt( (dy ** 2) + (dx ** 2) ) + 3 + "px";

        if (i == -graphPointsCount/2) line.style.width = 0+ "px";

        if (i == (graphPointsCount/2)+1) line.style.width = Math.sqrt( (dy ** 2) + (dx ** 2) )+ "px";

        line.style.height = "3px";

        line.style.borderRadius = "25%";

        const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

        line.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";
        
        line.style.left = ((i + graphPointsCount / 2) / (graphPointsCount) ) * Constants.CANVASWIDTH+"px";

        line.style.bottom = trueYValue+"px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(line);
        

    }

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  

}



function histogramGraph(data1, data2) {

    const myId = "No" + graphRenderedTimes;
    
    graphRenderedTimes++;
    
    if (data2=="null" || !Number.isInteger(data2) || data2 < 1 || !verifyData(parentData, data1)) return;
    
    data1Counts = [];
    data1Names = [];
    
    countData(data1, data1Names, data1Counts);
    
    if (verifyInt(data1Names) == false) return;
    
    const graphName = parentData.parentItem + " Count vs " + data1;

    const dataSum = sumData(data1Counts);

    dataSort(data1Names, data1Counts);

    const maxValue = Math.max(...data1Names) + 1; //Makes sure the max value isn't on the boundary

    const minValue = Math.min(...data1Names);

    const classWidth = (maxValue - minValue) / data2;

    let classNames = [];

    let classCount = [];

    for (let i = 0; i < data2; i++) { //+1 because we want it to end at the max value.

        let upperLimit = parseFloat((minValue + ((i+1) * classWidth)).toPrecision(Constants.SIGFIGCONSTANT));

        let lowerLimit = parseFloat((minValue + ((i) * classWidth)).toPrecision(Constants.SIGFIGCONSTANT));

        if (i == 0) lowerLimit = minValue;


        if (i == data2 - 1) upperLimit = maxValue;


        classNames.push(lowerLimit.toString() + " - " + upperLimit.toString());

        classCount.push(0)

        //if (i == 0) classCount[0] = 1;

        for (let j = 0; j < parentData[data1].length; j++) {

            if (parentData[data1][j] >= lowerLimit && parentData[data1][j] < upperLimit) {


                classCount[i]++;
            }
        }
    }

    const interval = Math.round(classNames[1] - classNames[0]);

    makeGraph("end", "end", myId);

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";

    const graphSections = calculateHistogramBarWidth(data2);

    const graphDataDimensions = makeLinesY(classCount, myId, true);


    makeBars(myId, graphDataDimensions[0], graphDataDimensions[1], graphSections, classCount, classNames);

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  
    
}


function dotPlotGraph(data1, data2) {

    const myId = "No" + graphRenderedTimes;
    
    graphRenderedTimes++;

    if (!verifyData(parentData, data1) || !verifyData(parentData, data2)) return;
    
    

    if (!verifyInt(parentData[data2])) return; //Only 1 MUST be an int dataset. 


    const graphName = parentData.parentItem+"'s "+data1+ " vs "+data2;

    let data1Counts = [];
    
    let data1Names = [];

    let data2Counts = [];

    let data2Names = [];


    countData(data1, data1Names, data1Counts);

    dataSort(data1Names, data1Counts);

  
    makeGraph("end", "end", myId);

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = data2;

    makeCustomLinesX(data1Names, myId);

    const maxY = makeDistributedLinesY(parentData[data2], myId);

    const linesX = data1Names.length + 1; //+1 because there is an extra line.

    const intervalX = Constants.CANVASWIDTH / linesX;
    
    

    for (let i = 0; i < parentData[data1].length; i++) {

        const point = document.createElement("div");
        
        point.className = "graphPoint variablePosition";

        point.style.left = intervalX * (data1Names.indexOf(parentData[data1][i]) + 1 )+ "px";

        point.style.bottom = Constants.CANVASHEIGHT * ((parentData[data2][i] - maxY[1]) / (maxY[0] - maxY[1])) + "px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(point);

    }

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  

}

function boxPlotGraph(data1, data2) {

    const myId = "No" + graphRenderedTimes;
    
    graphRenderedTimes++;

    if (!verifyData(parentData, data1) || !verifyData(parentData, data2)) return;
    
    if (!verifyInt(parentData[data2])) return; //Only 1 MUST be an int dataset. 

    const graphName = parentData.parentItem +"'s " +data2+" vs "+data1;

    let data1Counts = [];
    
    let data1Names = [];

    let data1Arrays = [];

    let data2Names = [];

    let data2Counts = [];

    countData(data1, data1Names, data1Counts);

    countData(data2, data2Names, data2Counts)

    for (let i = 0; i < data1Names.length; i++) { //assign specific arrays to each category

        let myArray = [];

        for (let j = 0; j < parentData[data1].length; j++) {

            if (parentData[data1][j] == data1Names[i]) {

                myArray.push(parentData[data2][j]);

            }

        }

        data1Arrays.push(myArray);

    }

    
    dataSort(data1Names, data1Arrays);

    

    let data1Medians = [];

    for (let i = 0; i < data1Arrays.length; i++) {

        dataSort(data1Arrays[i]);     
        

        let dataMedianID = data1Arrays[i].length;

        if (Number.isInteger((dataMedianID - 1) / 2)) {

            data1Medians.push(data1Arrays[i][(dataMedianID - 1) / 2]);

        } else {

            const UpperMedianID = (dataMedianID / 2);

            const lowerMedianID = (dataMedianID / 2) - 1;

            const trueMedian = data1Arrays[i][lowerMedianID] + ((data1Arrays[i][UpperMedianID] - data1Arrays[i][lowerMedianID]) / 2)

            data1Medians.push(trueMedian);

        }
        

    }


    const maxValue = Math.max(...parentData[data2]);

    const minValue = Math.min(...parentData[data2]);

    makeGraph("end", "end", myId);

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = data2;

    makeCustomLinesX(data1Names, myId);

    const maxMinY = makeDistributedLinesY(parentData[data2], myId);

    const sectionYAxisSize = (maxMinY[0] - maxMinY[1]);

    const graphSectionSize = (Constants.CANVASWIDTH / (data1Names.length + 1))


    let colorCycle = 0

    for (let i = 0; i < data1Names.length; i++) {

        const relativeMinValue = data1Arrays[i][0];

        const relativeMaxValue = data1Arrays[i][data1Arrays[i].length - 1];
        
        const barLeft = (graphSectionSize * (i+1));

        const barWidth = (graphSectionSize / 2);
        
        const marginDiv = document.createElement("div");

        marginDiv.className = "variablePosition";

        marginDiv.id = "graphNo"+myId+"marginDiv"+i;

        marginDiv.style.transform = ("translate( -50%, 0%)");

        marginDiv.style.left = barLeft + "px";

        marginDiv.style.bottom = ((relativeMinValue - maxMinY[1]) / sectionYAxisSize) * Constants.CANVASHEIGHT + "px";

        marginDiv.style.height = ((relativeMaxValue - relativeMinValue) / sectionYAxisSize) * Constants.CANVASHEIGHT + "px";

        marginDiv.style.width = barWidth + "px"

        marginDiv.style.borderBlock = "1px solid black";

        marginDiv.style.zIndex = "-5";

        document.getElementById(GRAPHCLASSES.graphCanvas + myId).appendChild(marginDiv);

        const marginLine = document.createElement("div");

        marginLine.style.width = "1px";

        marginLine.style.height = ((relativeMaxValue - relativeMinValue) / sectionYAxisSize) * Constants.CANVASHEIGHT + "px";

        marginLine.style.backgroundColor = "black";

        marginLine.style.zIndex = "-5";

        document.getElementById("graphNo"+myId+"marginDiv"+i).appendChild(marginLine);

        const quartileFactor = ((data1Arrays[i].length - 1) % 4) / 4;

        const quartile1Id =  Math.floor(((data1Arrays[i].length - 1)) / 4) //the low quartile.

        let quartile1Value = data1Arrays[i][quartile1Id];

        try {
            
            
            quartile1Value += quartileFactor * (data1Arrays[i][quartile1Id+1] - quartile1Value)
            
            
        } catch {
            
            quartile1Value = data1Arrays[i][quartile1Id];
            
        }
        
        const quartile3Id = Math.floor(((data1Arrays[i].length - 1)) * 0.75);
        
        let quartile3Value = data1Arrays[i][quartile3Id];


        try {
            
            
            quartile3Value += quartileFactor * (data1Arrays[i][quartile3Id+1] - quartile3Value)
            
            
        } catch {
            
            quartile3Value = data1Arrays[i][quartile3Id];
            
        }
        
        
        const barDiv = document.createElement("div");

        barDiv.className = "variablePosition"

        barDiv.style.bottom = ((quartile1Value - maxMinY[1]) / (sectionYAxisSize)) * Constants.CANVASHEIGHT + "px";

        barDiv.style.height = ((quartile3Value - quartile1Value) / sectionYAxisSize) * Constants.CANVASHEIGHT + "px";

        barDiv.style.width = barWidth + "px"

        barDiv.style.transform = "translate(-50%, 0%)";

        barDiv.style.backgroundColor = COLORCYCLE[colorCycle];

        barDiv.style.left = barLeft+"px";

        barDiv.style.border = "1px solid black";

        colorCycle = colorCycleCheck(colorCycle);

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(barDiv);

        const medianDiv = document.createElement("div");

        medianDiv.className = "variablePosition";
        
        medianDiv.style.transform = "translate(-50%, 50%)"

        medianDiv.style.left = barLeft+"px";

        medianDiv.style.height = "1px";

        medianDiv.style.width = (graphSectionSize / 2)+"px";

        medianDiv.style.backgroundColor = "black";

        medianDiv.style.zIndex = "2";
        
        medianDiv.style.bottom = ((data1Medians[i] - maxMinY[1]) / sectionYAxisSize) * Constants.CANVASHEIGHT + "px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(medianDiv);


        
        
    }


    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  
    
}


function lineGraph(data1, data2) { 

    const myId = "No" + graphRenderedTimes;

    graphRenderedTimes++;

    
    if (!verifyData(parentData, data1) || !verifyInt(parentData[data1])) return;
    
    
    const graphName = parentData.parentItem + " Count vs " + data1;

    let maxX = 0;

    let maxY = 0;

    let data1Names;
    let data1Counts;

    if (data2 == "null") {

        data1Names = [];
        data1Counts = [];
    
        countData(data1, data1Names, data1Counts);
    
    } else {

        if (!verifyData(parentData, data2) || !verifyInt(parentData[data2])) return;

        if (hasDuplicates(parentData[data1])) return;

        data1Names = [];
        data1Counts = [];
        dummyArray = [];
    
        data1Names = [...parentData[data1]];

        data1Counts = [...parentData[data2]];


    }

        dataSort(data1Names, data1Counts);
    
        makeGraph("start", "end", myId);
    

        document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

        document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

        document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";

        if (data2!="null") document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = data2;
    
        maxY = makeLinesY(data1Counts, myId, false, "scatter");
    
        maxX = makeLinesX(data1Names, myId, false, "lineGraph");

    for (let i = 0; i < data1Names.length - 1; i++) { // -1 because there is an extra point added if not

        const point = document.createElement("div");

        point.className = "variablePosition graphPoint";

        const currentX = ((data1Names[i] - maxX[1])/(maxX[0])) * Constants.CANVASWIDTH;

        const currentY = ((data1Counts[i] - maxY[1])/(maxY[0])) * Constants.CANVASHEIGHT;

        point.style.left = currentX+"px";

        point.style.bottom = currentY+"px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(point);

        if (i != 0) {

            const line = document.createElement("div");

            line.className = "variablePosition graphableLine";

            line.style.left = ((lastX+currentX) / 2) +"px"

            line.style.bottom = ((lastY+currentY) / 2) +"px"

            let dx = (currentX - lastX);

            let dy = (currentY - lastY);

            line.style.width = Math.sqrt(dx*dx + dy*dy) + "px";

            const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

            line.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(line);

        }

        lastX = currentX;

        lastY = currentY;

        if (i == data1Names.length- 2) { // last Item!
            const finalX = ((data1Names[i+1] - maxX[1])/(maxX[0])) * Constants.CANVASWIDTH;

            const finalY = ((data1Counts[i+1] - maxY[1])/(maxY[0])) * Constants.CANVASHEIGHT; 

            const newLine = document.createElement("div");

            newLine.className = "variablePosition graphableLine";

            newLine.style.left = ((lastX+finalX) / 2) +"px"

            newLine.style.bottom = ((lastY+finalY) / 2) +"px"

            dx = (finalX - lastX);

            dy = (finalY - lastY);

            newLine.style.width = Math.sqrt(dx*dx + dy*dy) + "px";



            const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

            newLine.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(newLine);

            const finalPoint = document.createElement("div");

            finalPoint.className = "variablePosition graphPoint";

            finalPoint.style.left = finalX+"px";

            finalPoint.style.bottom = finalY+"px";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(finalPoint);
        }



    


    }



    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  





}




function frequencyPolygonGraph(data1, data2) {

    //in this case, data2 will represent how many classes we have. So, this function will have a unique Y-Axis Line Rendering function

    const myId = "No" + graphRenderedTimes;

    
    graphRenderedTimes++;
    
    if (data2=="null" || !Number.isInteger(data2) || data2 < 1 || !verifyData(parentData, data1)) return;
    
    data1Counts = [];
    data1Names = [];
    
    countData(data1, data1Names, data1Counts);
    
    if (verifyInt(data1Names) == false) return;
    
    const graphName = parentData.parentItem + " Count vs " + data1;

    const dataSum = sumData(data1Counts);

    dataSort(data1Names, data1Counts);

    const maxValue = Math.max(...data1Names);

    const minValue = Math.min(...data1Names);

    const classWidth = (maxValue - minValue) / data2;

    let classNames = [];

    for (let i = 0; i < data2+1; i++) { //+1 because we want it to end at the max value.

        classNames.push(minValue + (i * classWidth));

    }

    const interval = Math.round(classNames[1] - classNames[0], 0);

    makeGraph("end", "end", myId);

    document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

    document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = parentData.parentItem + " Count";

    const yMaxPoint = frequencyPolygonLines(classNames, data1Names, data1Counts, myId);

    const xTotalPoints = data2+2;

    let currentCount = 0;

    let lastX = 0;

    let lastY = 0;

    for (let i = 0; i < xTotalPoints; i++) {

        currentCount = 0; //the system always misses the min value.

        for (let j = 0; j < data1Names.length; j++) {
            try {


                if (data1Names[j] >= classNames[i-2] && data1Names[j] < classNames[i-1]) {
                    currentCount+=data1Counts[j];
                }

            } catch {

            }

        }

        const point = document.createElement("div");

        point.className = "variablePosition graphPoint";

        const currentX = i/xTotalPoints * Constants.CANVASWIDTH;

        const currentY = (Constants.CANVASHEIGHT) * (currentCount / yMaxPoint);

        point.style.left = currentX+"px";

        point.style.bottom = currentY+"px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(point);

        if (i != 0) {

            const line = document.createElement("div");

            line.className = "variablePosition graphableLine";

            line.style.left = ((lastX+currentX) / 2) +"px"

            line.style.bottom = ((lastY+currentY) / 2) +"px"

            let dx = (currentX - lastX);

            let dy = (currentY - lastY);

            line.style.width = Math.sqrt(dx*dx + dy*dy) + "px";

            const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

            line.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(line);

        }

        lastX = currentX;

        lastY = currentY;

        if (i == xTotalPoints - 1) { // last Item!
            currentCount = data1Counts[data1Names.indexOf(maxValue)];

            const finalX = (i+1)/xTotalPoints * Constants.CANVASWIDTH;

            const finalY = (Constants.CANVASHEIGHT) * (currentCount / yMaxPoint); 

            const newLine = document.createElement("div");

            newLine.className = "variablePosition graphableLine";

            newLine.style.left = ((lastX+finalX) / 2) +"px"

            newLine.style.bottom = ((lastY+finalY) / 2) +"px"

            dx = (finalX - lastX);

            dy = (finalY - lastY);

            newLine.style.width = Math.sqrt(dx*dx + dy*dy) + "px";



            const rotationFactor = -Math.atan((dy) / (dx)) * (180 / Math.PI);

            newLine.style.transform = "translate(-50%, 50%) rotate("+rotationFactor+"deg)";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(newLine);

            const finalPoint = document.createElement("div");

            finalPoint.className = "variablePosition graphPoint";

            finalPoint.style.left = finalX+"px";

            finalPoint.style.bottom = finalY+"px";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(finalPoint);
        }

    }


    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  

}



function funnelGraph(data1, data2) {

    const myId = "No"+graphRenderedTimes;

    graphRenderedTimes++;
    

    let data1Names = [];
    let data1Counts = [];

    if (verifyData(parentData, data1) == false) {
        return;
    }

    let graphName = parentData.parentItem + " Count vs " + data1;
    
    countData(data1, data1Names, data1Counts);

    if (!Constants.RAW) {

        let dummyData = [];
        data1Counts = [];
        data1Names = [];

        if (verifyData(parentData, data2) == false) {
            return;
        }

        forceCountData(data2, data1Counts);

        countData(data1, data1Names, dummyData);

        graphName = data1 + " vs " + data2;

    }

    makeGraph("center","end", myId);

    dataSort(data1Counts, data1Names);

    reverseDataOrder(data1Counts);

    reverseDataOrder(data1Names);

    //reverse the dataSort 

    const dataMax = data1Counts[0];

    const widthFactor = Constants.CANVASWIDTH * 0.9 / dataMax; 

    const heightFactor = Constants.CANVASHEIGHT * 0.8 / data1Counts.length;

    //max width shouldn't touch the edges. The maxwidth should be 80% of it. Same with the total height.

    let colorCycle = 0;

    let nextWidth = 1; //1 is a dummy value 

    let lastDifference = 0;

    for (let i = 0; i < data1Counts.length; i++) {

        
        const funnelBar = document.createElement("div");

        funnelBar.className = "variablePosition";

        const currentWidth = widthFactor * data1Counts[i];

        funnelBar.style.height = (heightFactor) + "px";

        funnelBar.style.backgroundColor = COLORCYCLE[colorCycle];

        //funnelBar.style.left = (Constants.CANVASWIDTH / 2) + "px"; //dead center of the canvas.


        if (!(i == data1Counts.length - 1)) { //last item

            nextWidth = (widthFactor * data1Counts[i+1]);
            
        } else {

            nextWidth = currentWidth - (lastDifference / 2);
        }

        const neededDifference = (currentWidth - nextWidth) / 2 //we need 2 triangles, so divide by 2

        funnelBar.style.width = (currentWidth - 2 * neededDifference) + "px";

        //make the triangles!

        const leftTriangle = document.createElement("div");

        leftTriangle.className = "variablePosition";

        leftTriangle.style.width = 0;

        leftTriangle.style.height = 0;

        leftTriangle.style.borderStyle = "solid";

        leftTriangle.style.borderWidth = (heightFactor + 1* find2DGraphScale()) + "px 0 0 "+ (neededDifference+4* find2DGraphScale())+"px";

        leftTriangle.style.borderColor = COLORCYCLE[colorCycle] +" transparent transparent transparent";

        leftTriangle.style.right = ((currentWidth - 2 * neededDifference) / 2) + (Constants.CANVASWIDTH / 2)-(1.5 * find2DGraphScale()) + "px"; // -0.4 connects them.

        leftTriangle.style.bottom = ((0.9 * Constants.CANVASHEIGHT - heightFactor) - heightFactor * i) + "px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(leftTriangle)

        const rightTriangle = document.createElement("div");

        rightTriangle.className = "variablePosition";

        rightTriangle.style.width = 0;

        rightTriangle.style.height = 0;

        rightTriangle.style.borderStyle = "solid";

        rightTriangle.style.borderWidth = (heightFactor + 1* find2DGraphScale()) + "px " + (neededDifference+4* find2DGraphScale()) +"px 0 0";

        rightTriangle.style.borderColor = COLORCYCLE[colorCycle] +" transparent transparent transparent";

        rightTriangle.style.left = ((currentWidth - 2 * neededDifference) / 2) + (Constants.CANVASWIDTH / 2)-(1.5 * find2DGraphScale()) + "px"; // -1 connects them.

        rightTriangle.style.bottom = ((0.9 * Constants.CANVASHEIGHT - heightFactor) - heightFactor * i) + "px";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(rightTriangle)

        lastDifference = neededDifference;

        funnelBar.style.bottom = ((0.9 * Constants.CANVASHEIGHT - heightFactor) - heightFactor * i) + "px"; //90% range. 10% is half of 20%.

        funnelBar.innerHTML = data1Counts[i];

        funnelBar.style.fontSize = 1.2 * Math.min(GraphDefaults.PFONTSIZE, 140 / String(data1Counts[i]).length) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px"

        funnelBar.style.color = "white";

        document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(funnelBar);

        colorCycle = colorCycleCheck(colorCycle);
        
    }
    
    funnelGraphLabels(data1Names, myId);

    document.getElementById(GRAPHCLASSES.graphTitle+"Text"+myId).innerHTML = graphName;

    document.getElementById(GRAPHCLASSES.xAxisTitle+"Text"+myId).innerHTML = parentData.parentItem + " Count";

    if (!Constants.RAW) {

        document.getElementById(GRAPHCLASSES.xAxisTitle+"Text"+myId).innerHTML = data2;

    }

    document.getElementById(GRAPHCLASSES.yAxisTitle+"Text"+myId).innerHTML = data1;


    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;  

}



function correlationHeatmapGraph(data1) {

    //this is a unique case where data1 is an array of headers.

    const myId = "No"+graphRenderedTimes;

    let graphName = parentData.parentItem+" Correlation Heatmap";

    graphRenderedTimes++;

    let data1Names = [];
    let data1Data = [];

    for (let i = 0; i < data1.length; i++) {

        if (!verifyData(parentData, data1[i])) return;

        data1Names.push(data1[i]);

        data1Data.push(parentData[data1[i]])


    }

    dataSort(data1Names, data1Data);



    makeGraph("end", "end", myId);

    //box logic

    const widthFactor = Constants.CANVASWIDTH / data1Names.length;

    const heightFactor = Constants.CANVASHEIGHT / data1Names.length;

    document.getElementById(GRAPHCLASSES.graphCanvas+myId).classList.remove("bordered")

    for (let i = 0; i < data1Names.length; i++) {

        const currentData = data1Data[i];

        for (let j = 0; j < data1Names.length; j++) {

            const currentCorrelation = roundToify(calculateCorrelationCoefficient(currentData, data1Data[j]));


            const box = document.createElement("div");

            box.className = "variablePosition";

            box.style.height = heightFactor + "px";

            box.style.width = widthFactor + "px";

            box.style.left = ((j) * widthFactor)+"px";

            box.style.bottom = (Constants.CANVASHEIGHT - (i+1) * heightFactor)+"px";
            
            box.style.color = "white";

            box.style.backgroundClip = "border-box";

            box.style.borderLeft = "solid black 2px";

            box.style.borderTop = "solid black 2px";

            if (j == data1Names.length-1) { //last one

                box.style.borderRight = "solid black 2px"

            }

            if (i == data1Names.length-1) { //last one

                box.style.borderBottom = "solid black 2px"

            }

            if (Math.abs(currentCorrelation) < 0.5) box.style.color = "black";

            if (currentCorrelation > 0) box.style.backgroundColor = "rgb("+(255-(currentCorrelation*255/4))+", "+(255-(currentCorrelation*255/1.3))+", "+(255-(currentCorrelation*255))+")";

            if (currentCorrelation < 0) box.style.backgroundColor = "rgb("+(255-(-currentCorrelation*255))+", "+(255-(-currentCorrelation*255/1.3))+", "+(255-(-currentCorrelation*255/4))+")";

            if (currentCorrelation == 0) box.style.backgroundColor = "white";

            box.innerHTML = currentCorrelation;

            box.style.fontSize = (5 * GraphDefaults.PFONTSIZE / data1Names.length) * find2DGraphScale() + "px";

            document.getElementById(GRAPHCLASSES.graphCanvas+myId).appendChild(box);

        }


    }

    makeCustomLabelsX(data1Names, myId);

    let reversedData1Names = [...data1Names];

    reverseDataOrder(reversedData1Names);

    makeCustomLabelsY(reversedData1Names, myId)

    document.getElementById(GRAPHCLASSES.yAxisTitle + myId).remove();

    document.getElementById(GRAPHCLASSES.xAxisTitle + "Text" + myId).remove()

    document.getElementById(GRAPHCLASSES.graphTitle + "Text" + myId).innerHTML = graphName;

    const heatmapLegendDiv = document.createElement("div");

    heatmapLegendDiv.style.height = 1.3 * (GraphDefaults.AXISTITLEVARIABLESIZE * Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) + "px";

    heatmapLegendDiv.style.width = 1 * Constants.CANVASWIDTH + "px";

    heatmapLegendDiv.style.position = "relative";

    const heatmapLegendDiagram = document.createElement("div");

    heatmapLegendDiagram.className = "variablePosition bordered"

    heatmapLegendDiagram.style.transform = "translateY(50%)"

    heatmapLegendDiagram.style.bottom =  (GraphDefaults.AXISTITLEVARIABLESIZE * Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) + "px";

    for (let i = 0; i < 5; i++) {

        const newLabel = document.createElement("p")

        newLabel.className = "variablePosition"

        newLabel.style.left = ((i / 4) * Constants.CANVASWIDTH) + "px"

        newLabel.style.bottom = 0 * (GraphDefaults.AXISTITLEVARIABLESIZE * Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) +"px";

        newLabel.style.transform = "translate(-50%, 50%)"

        newLabel.style.fontSize = (0.9 * GraphDefaults.PFONTSIZE * find2DGraphScale())+"px";

        newLabel.innerHTML = (-1 + 0.5 * i)

        heatmapLegendDiv.appendChild(newLabel);

    }

    //heatmapLegendDiagram.style.left =  (GraphDefaults.AXISTITLEVARIABLESIZE * Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) + "px";

    heatmapLegendDiagram.style.height = 0.75 * (GraphDefaults.AXISTITLEVARIABLESIZE * Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) + "px";

    heatmapLegendDiagram.style.width = 1 * Constants.CANVASWIDTH + "px";

    heatmapLegendDiagram.style.backgroundColor = "white"; /* For browsers that do not support gradients */

    heatmapLegendDiagram.style.backgroundImage = "linear-gradient(to right, rgb(0, 59, 191) , white, rgb(191, 59, 0))";
    
    heatmapLegendDiv.appendChild(heatmapLegendDiagram);

    document.getElementById(GRAPHCLASSES.xAxisTitle + myId).append(heatmapLegendDiv);

    //document.getElementById(GRAPHCLASSES.graphParent + myId).style.height = (Constants.CANVASHEIGHT + (Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH) * (GraphDefaults.PARENTSIDELENGTH - GraphDefaults.SIDELENGTH) + 20 * findHeightGraphScale()) + "px";

    if (Constants.CUSTOMNAME != "null") document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = Constants.CUSTOMNAME;      

}














// ##########################
// BAR GRAPH SUBFUNCTIONS
// ##########################












function assignColors(dataNames) {

    dataNamesColors = [];

    let colorCycle = 0;

    for (let i = 0; i < dataNames.length; i++) {

        dataNamesColors.push(COLORCYCLE[colorCycle]);

        colorCycle = colorCycleCheck(colorCycle);

    }
    
    return dataNamesColors;
}


function makeLegends(dataNames, id) {

    const legend = document.createElement("p");

    const extraSpaces = 4;

    let legendText = ""

    let colorCycle = 0;

    for (let i = 0; i < dataNames.length; i++) {
        legendText += "<span style=\'color: "+COLORCYCLE[colorCycle]+"\'>&#9632;&nbsp;<span><span style=\'color: black\'>"+dataNames[i]+"&nbsp;&nbsp;&nbsp;&nbsp;"
        colorCycle = colorCycleCheck(colorCycle);
    }
    
    legendText.slice(0, legendText.length - extraSpaces - 1);

    legend.innerHTML = legendText;
    legend.style.color = "white";
    
    legend.style.fontSize = (Math.min(GraphDefaults.PFONTSIZE, GraphDefaults.PFONTSIZE * 12 / (Math.max(1, (dataNames.length - 4)))) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)))+"px";


    document.getElementById(GRAPHCLASSES.xAxisTitle+id).style.display= "grid";
    document.getElementById(GRAPHCLASSES.xAxisTitle+id).style.gridTemplateColumns = Constants.CANVASWIDTH + "px";

    document.getElementById(GRAPHCLASSES.xAxisTitle+id).appendChild(legend);
}

function calculateBarWidth(count) {
    let trueCount = count+( (count+1)*0.5 /* add space between bars */ ) +Constants.BARSECTIONCONSTANT * 0.5;
    let section = Constants.CANVASWIDTH / trueCount;

    graphSections = [section/2];

    for (let i = 0; i < count; i++) {
        graphSections.push(section/2);
        graphSections.push(section);
    }

    graphSections.push(section/2);
    graphSections.push(section/2); //Always add spacer at end

    return graphSections;

}

function calculateHistogramBarWidth(count) {
    let trueCount = count +Constants.BARSECTIONCONSTANT * 0.5;
    let section = Constants.CANVASWIDTH / trueCount;

    graphSections = [section/2];

    for (let i = 0; i < count; i++) {
        graphSections.push(section);
    }

    graphSections.push(section/2); //Always add spacer at end

    return graphSections;

}

function makeBars(id, range, startingValue, graphSections, graphData1, graphData1Names, graphData2="null", graphData2Names="null") {

    const spacerWidth = graphSections[0];


    function makeBarSpacers(width, left, canvasID) {

        const spacer = document.createElement("div")

        spacer.className = "variablePosition"

        spacer.style.width = width+"px";
        spacer.style.height = Constants.CANVASHEIGHT + "px"
        spacer.style.left = left+"px";

        document.getElementById(GRAPHCLASSES.graphCanvas+canvasID).appendChild(spacer);
    }   

    function makeBarsData (width, left, canvasID, data, dataRange, dataStartingValue, color, bottom = "null") {

        const bar = document.createElement("div")

        bar.className = "variablePosition"

        if ((graphSections[0] != graphSections[1])) {
            bar.style.borderLeft = "solid black 1px";
        }
        bar.style.width = width+"px";
        bar.style.height = Constants.CANVASHEIGHT * ((data - dataStartingValue)/ dataRange) + "px"

        //bar.style.height = Math.abs(Constants.CANVASHEIGHT * data / dataRange)+"px";

        

        if (dataStartingValue <= 0) {

            bar.style.transform = "translateY(0%)";

            if (data <= 0) {

                bar.style.top = Constants.CANVASHEIGHT * (1 - Math.abs(dataStartingValue) / dataRange) + "px";


            } else {

                bar.style.bottom = Constants.CANVASHEIGHT * (Math.abs(dataStartingValue) / dataRange) + "px";


            }
            
        }

    
        bar.style.left = left+"px";
        bar.style.backgroundColor = color;
        
        if (bottom!="null") {

            bar.style.bottom = bottom+"px";

        }

        document.getElementById(GRAPHCLASSES.graphCanvas+canvasID).appendChild(bar);

    }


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

                colorCycle = 0;

                for (let j = 0; j<graphData2Names.length; j++) {

                    const item2 = graphData2[j][dataID]


                    makeBarsData(sectionSize, leftValue, id, item2, range, startingValue, COLORCYCLE[colorCycle], bottomValue);

                    bottomValue += Constants.CANVASHEIGHT * ((item2)/ range);

                    if (graphSections[0] == graphSections[1]) colorCycle = colorCycleCheck(colorCycle);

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
                labelDiv.style.overflowWrap = "break-word";
                labelDiv.style.wordBreak = "break-all";
            }

            document.getElementById(GRAPHCLASSES.xAxisLabels+id ).appendChild(labelDiv);

            const label = document.createElement("p");

            label.innerHTML = graphData1Names[dataID];
            label.style.fontSize = (Math.min(GraphDefaults.PFONTSIZE, 150 / ((graphSections.length - 4)/2.2)) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)))+"px";
            
            document.getElementById("xAxisLabel"+id+"Bar"+dataID).appendChild(label);

            if (graphSections[0] == graphSections[1]) {

                colorCycle = colorCycleCheck(colorCycle);

            }
            dataID++;

        }

        leftValue+=sectionSize;

    }

}











//#########################################################





//NORMAL DISTRIBUTION SUBFUNCTIONS





//#########################################################










function normalDistributionLines(paramY, paramX,  id, xAxisLines) {


    //yAxis first.

    const linesY = 11;

    let startValueY  = paramY[0];
    let maxValue = paramY[1] / 2;

    let lineInterval = Math.round(((maxValue - startValueY)/ 6), 1);

    let fontSize = 0;

    try {

        fontSize = Math.min(GraphDefaults.PFONTSIZE,  GraphDefaults.PFONTSIZE* 4/Math.sqrt(lineInterval.toString().length)) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2));
    } catch {
        fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)); 
    }


    if (lineInterval < 1) lineInterval = 1;

    for (i = 0; i < linesY; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.bottom = (i * Constants.CANVASHEIGHT / linesY) + "px";
        newLabel.innerHTML = (startValueY + i*lineInterval);
        newLabel.style.fontSize = fontSize  + "px";

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       
        const newLine = document.createElement("div");

        newLine.className = "graphLineY variablePosition";
        newLine.style.width = Constants.CANVASWIDTH + "px";
        newLine.style.bottom = (i * Constants.CANVASHEIGHT / linesY) + "px";
        newLine.style.backgroundColor = "#dddddd"
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
    }



    //xAxis next. Use classCount.length to determine the number of lines.

    const linesX = xAxisLines;

    let startValue  = parseFloat(paramX[0]);

    maxValue = parseFloat(paramX[1]);



    const interval = sigFigify(((maxValue - startValue) / linesX));


    //if (minValue > 0 && startValue <0) startValue = 0;

    try {

        fontSize = Math.min(GraphDefaults.PFONTSIZE,  GraphDefaults.PFONTSIZE* 4/Math.sqrt(interval.toString().length)) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2));
    } catch {
        fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)); 
    }
 

    for (i = 0; i <= linesX; i++) {



        
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.left = (i * Constants.CANVASWIDTH / linesX) + "px";
        newLabel.innerHTML = sigFigify((startValue + (i * interval)));
        newLabel.style.transform = "translateX(-50%)"

        newLabel.style.fontSize = fontSize+"px";

        document.getElementById(GRAPHCLASSES.xAxisLabels+id).appendChild(newLabel);

        if (i != linesX) {
            const newLine = document.createElement("div");
    
            newLine.className = "graphLineX variablePosition";
            newLine.style.height = Constants.CANVASHEIGHT + "px";
            newLine.style.left = (i * Constants.CANVASWIDTH / linesX) + "px";
            if (i!=0) newLine.style.backgroundColor = "black";
                
            document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
            

        }

    }
    
    return [startValue, maxValue, (lineInterval * linesY)];


}















//#########################################################





//OGIVE SUBFUNCTIONS





//#########################################################










function ogiveLines(classCount, itemCount,  id) {


    //yAxis first.

    const linesY = 11;

    let startValue  = 0;
    let maxValue = itemCount;
    let minValue = 0;

    const lineInterval = Math.ceil((maxValue - startValue)/ 9);



    for (i = 0; i < linesY; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.bottom = (i * Constants.CANVASHEIGHT / linesY) + "px";
        newLabel.innerHTML = (startValue + i*lineInterval);
        newLabel.style.transform = "translateY(50%)";
        newLabel.style.fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       
        const newLine = document.createElement("div");

        newLine.className = "graphLineY variablePosition";
        newLine.style.width = Constants.CANVASWIDTH +"px";
        newLine.style.bottom = (i * Constants.CANVASHEIGHT / linesY) + "px";
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);

    }



    //xAxis next. Use classCount.length to determine the number of lines.

    const linesX = classCount.length+1;

    startValue  = 0;
    maxValue = Math.max(...classCount);
    minValue = Math.min(...classCount);



    const interval = sigFigify((classCount[1] - classCount[0]));
    
    startValue = minValue - interval;

    if (minValue > 0 && startValue <0) startValue = 0;

    let fontSize = 0;

    try {

        fontSize = Math.min(GraphDefaults.PFONTSIZE,  GraphDefaults.PFONTSIZE * 10 / (classCount.length)) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2));
    } catch {
        fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)); 
    }

    for (i = 0; i <= linesX; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.left = (i * Constants.CANVASWIDTH / linesX) + "px";
        newLabel.innerHTML = sigFigify((minValue + (i-1) *interval));
        newLabel.style.fontSize = fontSize+"px";
        newLabel.style.transform = "translateX(-50%)";

        if (i==0) newLabel.innerHTML = sigFigify(startValue);

        document.getElementById(GRAPHCLASSES.xAxisLabels+id).appendChild(newLabel);

        if (i != linesX) {
            const newLine = document.createElement("div");
    
            newLine.className = "graphLineX variablePosition";
            newLine.style.height = Constants.CANVASHEIGHT + "px";
            newLine.style.left = (i * Constants.CANVASWIDTH / linesX) + "px";
                
            document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);

        }
        

    }

    return (lineInterval * linesY);


} 


function frequencyPolygonLines(classCount, itemNames, itemCounts,  id) {



    //xAxis first. Use classCount.length to determine the number of lines.

    const linesX = classCount.length+1;

    let startValue  = 0;
    let maxValue = Math.max(...classCount);
    let minValue = Math.min(...classCount);



    const interval = sigFigify((classCount[1] - classCount[0]));
    
    startValue = minValue - interval;

    if (minValue > 0 && startValue <0) startValue = 0;

    let fontSize = 0;

    try {

        fontSize = Math.min(GraphDefaults.PFONTSIZE,  GraphDefaults.PFONTSIZE * 10 / (classCount.length)) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2));
    } catch {
        fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)); 
    }

    for (i = 0; i <= linesX; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.left = (i * Constants.CANVASWIDTH / linesX) + "px";
        newLabel.innerHTML = sigFigify((minValue + (i-1) *interval));
        newLabel.style.fontSize = fontSize+"px";
        newLabel.style.transform = "translateX(-50%)";

        if (i==0) newLabel.innerHTML = sigFigify(startValue);

        document.getElementById(GRAPHCLASSES.xAxisLabels+id).appendChild(newLabel);

        if (i != linesX) {
            const newLine = document.createElement("div");
    
            newLine.className = "graphLineX variablePosition";
             newLine.style.height = Constants.CANVASHEIGHT + "px";
            newLine.style.left = (i * Constants.CANVASWIDTH / linesX) + "px";
                
            document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);

        }
        

    }


    //yAxis second!

    const linesY = 11;

    startValue  = 0;
    maxValue = -1;

    //Calculate the proper max!

    for (let i = 0; i < (classCount.length - 2); i++) {

        let testMaxValue = 0

        for (let j = 0; j < itemNames.length; j++) {
    
            if (itemNames[j] >= sigFigify((minValue + (i-2) *interval)) &&  itemNames[j] < sigFigify((minValue + (i-1) *interval))) {

                testMaxValue += itemCounts[j];

            }
            
        }

        maxValue = Math.max(maxValue, testMaxValue);

    }
    
    minValue = 0;


    if (maxValue == 0) {
        for (let i = 0; i < itemCounts.length; i++) {

            maxValue += itemCounts[i];

        }
    }

    

    const lineInterval = Math.ceil((maxValue - startValue)/ 9);



    for (i = 0; i < linesY; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.bottom = (i * Constants.CANVASHEIGHT / linesY) + "px";
        newLabel.innerHTML = (startValue + i*lineInterval);
        newLabel.style.transform = "translateY(50%)";
        newLabel.style.fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       
        const newLine = document.createElement("div");

        newLine.className = "graphLineY variablePosition";
        newLine.style.width = Constants.CANVASWIDTH +"px";
        newLine.style.bottom = (i * Constants.CANVASHEIGHT / linesY) + "px";
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);

    }

    return (lineInterval * linesY);


} 














//#########################################################





//PIE GRAPH SUBFUNCTIONS





//#########################################################








function makePieLabels(pieHeight, data1Names, data1Counts, id) {

    const labelsRadius = (pieHeight / 2) * 0.9 // labels are inside the pie graph. 

    const countTotal = sumData(data1Counts);

    let currentSum = 0;

    let maxSize = 1;

    for (let i = 0; i < data1Counts.length; i++) {

        maxSize = Math.max((data1Counts[i]).toString().length, maxSize);

    }

    for (let i = 0; i < data1Names.length; i++) {

        const label = document.createElement("p");

        label.className = "variablePosition";

        const angleRadiansPosition = (((data1Counts[i] / 2) + currentSum) / countTotal) * 2 * Math.PI;

        label.style.bottom = labelsRadius * Math.cos(angleRadiansPosition) + (Constants.CANVASHEIGHT / 2) + "px"; //polar conversion. Add canvas dimensions because 0, 0 is in bottom left corner, not center.

        label.style.left = labelsRadius * Math.sin(angleRadiansPosition) + (Constants.CANVASWIDTH / 2) + "px";

        label.style.color = "white";

        label.style.fontSize = Math.min(GraphDefaults.PFONTSIZE * 1.2, (GraphDefaults.PFONTSIZE * 6) / maxSize) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px"//slightly bigger in pie.

        label.innerHTML = data1Counts[i];

        document.getElementById(GRAPHCLASSES.graphCanvas + id).appendChild(label);

        currentSum += data1Counts[i];


    }




}













//#########################################################





//FUNNEL GRAPH SUBFUNCTIONS





//#########################################################






function funnelGraphLabels(dataNames, id) {

    for (let i = 0; i < dataNames.length; i++) {

        const labelDiv = document.createElement("div");

        const heightFactor = Constants.CANVASHEIGHT * 0.8 / dataNames.length;

        labelDiv.className = "variablePosition";

        labelDiv.style.width =  0.9 * GraphDefaults.DEFAULTYLABELSWIDTH * (Constants.CANVASWIDTH / GraphDefaults.SIDELENGTH)+"px"; //slightly more headroom with the 0.9

        labelDiv.style.height = ((0.8 * Constants.CANVASHEIGHT) / dataNames.length)+"px";

        labelDiv.style.bottom = ((0.9 * Constants.CANVASHEIGHT - heightFactor) - heightFactor * i) + "px"

        labelDiv.innerHTML = dataNames[i];

        //labelDiv.style.transform = "translateY(25%)";

        labelDiv.style.fontSize = (GraphDefaults.PFONTSIZE * (Constants.CANVASWIDTH / GraphDefaults.SIDELENGTH)) + "px";

        labelDiv.style.textAlign = "right";

        if ((dataNames[i].length) > 15) {
            labelDiv.style.overflowWrap = "break-word";
            //labelDiv.style.wordBreak = "break-all";
        }

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(labelDiv);



    }



}


















//#########################################################





//REUSABLE FUNCTIONS





//#########################################################

















function calculateStandardDeviation(dataArray) {

    const average = dataAverage(dataArray);

    let SDSum = 0

    for (let i = 0; i < dataArray.length; i++) {

        SDSum += (dataArray[i] - average) ** 2

    }

    SD = Math.sqrt(SDSum / dataArray.length)

    return SD;

}



function dataAverage(dataArray) {

    let sum = 0;

    for (let i = 0; i < dataArray.length; i++) {

        sum += dataArray[i];

    }


    return sum / dataArray.length;

    

}

function sumData(dataArray) {
    let ans = 0;

    for (let i = 0; i < dataArray.length; i++) {

        ans+=dataArray[i];

    } 

    return ans;

}

function verifyInt(dataArray) {

    for (let i = 0; i < dataArray.length; i++) {
        try {

            filler = dataArray[i] / 1;

            if (Number.isNaN(filler)) {
                return false;
            }

        } catch (e) {
            return false;
        }
    }

    return true;

}

function verifyData(dataParent, dataHeader) {
    if (Object.hasOwn(dataParent, dataHeader)) {
            return true;
    }
    return false;
}

function hasDuplicates(dataArray) {

    let dummyArray = [];
    let duped = false;

    for (let i = 0; i < dataArray.length; i++) {

        if (dummyArray.includes(dataArray[i])) {
            duped = true;
        } else {
            dummyArray.push(dataArray[i]);
        }

    }

    return duped;


}

function countData(dataHeader, dataNames, dataCounts) {
    for (let i = 0; i<parentData[dataHeader].length; i++) {
        
        let item1 = parentData[dataHeader][i];
        
        if (dataNames.includes(item1)) {
            
            dataCounts[dataNames.indexOf(item1)]++;
            
        } else {
            
            dataNames.push(item1);
            dataCounts.push(1);
            
        }
    }
}

function forceCountData(dataHeader, dataNames) {

    for (let i = 0; i<parentData[dataHeader].length; i++) {

        dataNames.push(parentData[dataHeader][i]);

    }

}



function makeLinesY(dataCounts, id, isData2=false, type="normal") {

    //calculate lines

    const lines = Constants.AXISLINES;

    let startValue  = 0;
    let maxValue = Math.max(...dataCounts);
    let minValue = Math.min(...dataCounts);

    
    if (minValue >= (0.6 * maxValue) && !isData2) { //60% bar, too close to top for min.
        
        startValue = Math.floor(0.4 * maxValue);
        
    }

    


    if (type == "scatter" && Constants.ADJUSTEDSCATTERPLOTS) {

        startValue = minValue - (maxValue - minValue) / 10;

    }

    lineInterval = Math.ceil(((maxValue - startValue)/ (lines - 2)));

    if (type=="scatter") lineInterval = ((maxValue - startValue)/ (lines - 1));


    trueLineInterval = lineInterval;

    lineInterval = sigFigify(lineInterval);

    if (minValue < 0) {

        
        startValue = 1.1 * minValue; 
        
        lineInterval = Math.ceil(((maxValue - startValue)/ (lines - 2)));
        
        let newMaximum = lineInterval * lines;

        let lessThanZero = startValue;

        let i = 1;

        while (lessThanZero < 0 && i <= lines) {

            lessThanZero = startValue + i * lineInterval;

            i++;

        }

        lessThanZero -= lineInterval;

        const amountToAdd = (-(lessThanZero));


        if (i > 2) lineInterval += ((amountToAdd) / (i-2));


    }



    for (i = 0; i < lines; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.bottom = (i * Constants.CANVASHEIGHT / lines) + "px";
        newLabel.innerHTML = sigFigify((startValue + i*lineInterval));
        newLabel.style.transform = "translateY(50%)";
        newLabel.style.fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       
        const newLine = document.createElement("div");

        newLine.className = "graphLineY variablePosition";
        newLine.style.width = Constants.CANVASWIDTH +"px";
        newLine.style.bottom = (i * Constants.CANVASHEIGHT / lines) + "px";
        if ((sigFigify((startValue + i*lineInterval))) == 0) newLine.style.backgroundColor = "#555555";
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
        

    }


    
    

    return [(lineInterval) * lines, startValue];

}

function makeCustomLinesY(dataNames, id, onlyLabels = false) {

    const lines = dataNames.length + 1; //extra line so that all lines are in the middle!

    for (let i = 1; i < lines; i++) {

        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.bottom = (i * Constants.CANVASWIDTH / lines) + "px";
        newLabel.innerHTML = dataNames[i-1];
        newLabel.style.transform = "translateY(50%)"
        newLabel.style.fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       if (!onlyLabels) {

            const newLine = document.createElement("div");

            newLine.className = "graphLineY variablePosition";
            newLine.style.width = Constants.CANVASHEIGHT + "px";
            newLine.style.bottom = (i * Constants.CANVASWIDTH / lines) + "px";
                
            document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);

       }

    }

}

function makeCustomLabelsY(dataNames, id) {

    const lines = dataNames.length;
    
    for (let i = 0; i < lines; i++) {

        const newLabel = document.createElement("p");

        newLabel.style.maxWidth = 0.9 * GraphDefaults.DEFAULTYLABELSWIDTH * findWidthGraphScale();
        newLabel.className = "variablePosition";
        newLabel.style.bottom = ((i + 0.5) * Constants.CANVASHEIGHT / lines) + "px";
        newLabel.innerHTML = dataNames[i];
        newLabel.style.transform = "translateY(50%)"
        newLabel.style.fontSize = Math.min(GraphDefaults.PFONTSIZE, 5 * GraphDefaults.PFONTSIZE / dataNames.length) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        if ((dataNames[i].length) > 15) {
            newLabel.style.overflowWrap = "break-word";
            //newLabel.style.wordBreak = "break-all";
        }

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

    }
}

function makeDistributedLinesY(dataCounts, id) {

    const lines = Constants.AXISLINES;

    let startValue  = 0;
    let maxValue = Math.max(...dataCounts);
    let minValue = Math.min(...dataCounts);

    
    startValue = minValue;


    lineInterval = Math.ceil(((maxValue - startValue)/ (lines - 2)));

    
    trueLineInterval = lineInterval;
    
    lineInterval = sigFigify(lineInterval);
    
    startValue = sigFigify(startValue - lineInterval)


    for (i = 0; i < lines; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.transform = "translateY(50%)"
        newLabel.style.bottom = (i * Constants.CANVASHEIGHT / lines) + "px";
        newLabel.innerHTML = parseFloat((startValue + i*lineInterval).toPrecision(Constants.SIGFIGCONSTANT));
        newLabel.style.fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

       
        const newLine = document.createElement("div");

        newLine.className = "graphLineY variablePosition";
        newLine.style.width = Constants.CANVASWIDTH +"px";
        newLine.style.bottom = (i * Constants.CANVASHEIGHT / lines) + "px";
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
        

    }


    
    

    return [startValue + (lineInterval) * lines, startValue];

}

function makeLinesX(dataCounts, id, isData2=false, type="normal") {

    //calculate lines

    const lines = Constants.AXISLINES;

    let startValue  = 0;
    let maxValue = Math.max(...dataCounts);
    let minValue = Math.min(...dataCounts);

    

    
    if (minValue >= (0.6 * maxValue) && !isData2) { //60% bar, too close to top for min.
        
        startValue = Math.floor(0.4 * maxValue);
        
    }

    if (type == "scatter" && Constants.ADJUSTEDSCATTERPLOTS) {

        startValue = minValue - (maxValue - minValue) / 10;

    }


    lineInterval = sigFigify((maxValue - startValue)/ 9);

    if (type=="scatter") lineInterval = sigFigify((maxValue - startValue)/ 10);

    if (type == "lineGraph") {

        startValue = minValue;

        maxValue = Math.max(...dataCounts);

        lineInterval = sigFigify((maxValue - startValue)/ 10);

    }

    if (minValue < 0) {

        
        startValue = 1.1 * minValue; 
        
        lineInterval = Math.ceil(((maxValue - startValue)/ (lines - 2)));
        
        let newMaximum = lineInterval * lines;

        let lessThanZero = startValue;

        let i = 1;

        while (lessThanZero < 0 && i <= lines) {

            lessThanZero = startValue + i * lineInterval;

            i++;

        }

        lessThanZero -= lineInterval;

        const amountToAdd = (-(lessThanZero));


        if (i > 2) lineInterval += ((amountToAdd) / (i-2));


    }



    //lineInterval = parseFloat(lineInterval.toPrecision(Constants.SIGFIGCONSTANT));


    let fontSize = 0;

    try {

        fontSize = Math.min(GraphDefaults.PFONTSIZE,  GraphDefaults.PFONTSIZE* 4/Math.sqrt(lineInterval.toString().length)) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2));
    } catch {
        fontSize = GraphDefaults.PFONTSIZE * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)); 
    }


    for (i = 0; i <= lines; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.left = (i * Constants.CANVASWIDTH / 11) + "px";
        newLabel.style.transform = "translateX(-50%)"
        newLabel.innerHTML = sigFigify((startValue + i*lineInterval));
        newLabel.style.fontSize = fontSize + "px";

        document.getElementById(GRAPHCLASSES.xAxisLabels+id).appendChild(newLabel);

        if (i != lines) {
            const newLine = document.createElement("div");
    
            newLine.className = "graphLineX variablePosition";
            newLine.style.height = Constants.CANVASHEIGHT + "px";
            newLine.style.left = (i * Constants.CANVASWIDTH / 11) + "px";
            if ((sigFigify((startValue + i*lineInterval))) == 0) newLine.style.backgroundColor = "#555555";
                
            document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);

        }
        

    }

    return [(lineInterval) * 11, startValue];

}

function makeCustomLinesX(dataNames, id, onlyLabels = false) {

    const lines = dataNames.length+1; //extra line so that all lines are in the middle!

    for (let i = 1; i < lines; i++) {

        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";
        newLabel.style.left = ((i) * Constants.CANVASWIDTH / lines) + "px";
        newLabel.innerHTML = dataNames[i-1];
        newLabel.style.transform = "translate(-50%, 0%)"
        newLabel.style.fontSize = Math.min((GraphDefaults.PFONTSIZE * 10 / (lines)), GraphDefaults.PFONTSIZE) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        document.getElementById(GRAPHCLASSES.xAxisLabels+id).appendChild(newLabel);

       if (!onlyLabels) {
        const newLine = document.createElement("div");

        newLine.className = "graphLineX variablePosition";
         newLine.style.height = Constants.CANVASHEIGHT + "px";
        newLine.style.left = (i * Constants.CANVASWIDTH / lines) + "px";
            
        document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
       }

    }

}


function makeCustomLabelsX(dataNames, id) {

    const lines = dataNames.length;
    
    for (let i = 0; i < lines; i++) {

        const newLabel = document.createElement("div");

        newLabel.style.maxWidth = 0.9 * (Constants.CANVASWIDTH / lines) + "px"
        newLabel.className = "variablePosition";
        newLabel.style.left = ((i + 0.5) * Constants.CANVASWIDTH / lines) + "px";
        newLabel.innerHTML = dataNames[i];
        newLabel.style.transform = "translateX(-50%)"
        newLabel.style.fontSize = Math.min(GraphDefaults.PFONTSIZE, 5 * GraphDefaults.PFONTSIZE / dataNames.length) * ((Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2)) + "px";

        if ((dataNames[i].length) > 15) {
            newLabel.style.overflowWrap = "break-word";
            //newLabel.style.wordBreak = "break-all";
        }

        document.getElementById(GRAPHCLASSES.xAxisLabels+id).appendChild(newLabel);

    }
}


function dataSort(dataNames, dataNumbers = "null") {

    if (!Constants.SORT) {

        return;

    }

    const originalNames = [...dataNames];
    let sortedNames = dataNames;
    let isNumber = true;

    for (let i = 0; i < sortedNames.length; i++) { 

        try {

            filler = sortedNames[i] / 1;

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

    if (dataNumbers != "null") {


        const originalNumbers = [...dataNumbers];
        let sortedNumbers = dataNumbers;
    
        for (let i = 0; i < sortedNames.length; i++) { 
    
            newIndex = originalNames.indexOf(sortedNames[i]);
    
            sortedNumbers[i] = originalNumbers[newIndex];
    
            originalNames.splice(newIndex, 1);

            originalNumbers.splice(newIndex, 1);

        }


    }
 





    return dataNames;

}



function reverseDataOrder(dataNames) {

    originalData = [...dataNames];

    for (let i = 0; i < originalData.length; i++) {

        dataNames[i] = originalData[originalData.length - i - 1];// -1 because minimum index is 0.

    }



}

function colorCycleCheck(count) {
    if (count >= COLORCYCLE.length-1) { //the maximum
        return 0;
    } else {
        return count+1;
    }
}

function sigFigify(number) {

    if (Constants.SIGFIGCONSTANT > 0) {
        return parseFloat(number.toPrecision(Constants.SIGFIGCONSTANT));
    } else {
        return roundToify(number);
    }

}

function roundToify(num) {

  const factor = 10 ** Constants.DECIMALPLACESCONSTANT;
  return Math.round(num * factor) / factor;

}

function calculateCorrelationCoefficient(data1Counts, data2Counts) {
    
    dataSetX = [...data1Counts];

    dataSetY = [...data2Counts];

    if (dataSetX.length != dataSetY.length) return;

    xMean = sumData(dataSetX) / dataSetX.length;

    yMean = sumData(dataSetY) / dataSetY.length;

    let covariance = 0;

    let sampleVarianceX = 0;

    let sampleVarianceY = 0;

    for (let i = 0; i < dataSetX.length; i++) {

        covariance += (dataSetX[i] - xMean) * (dataSetY[i] - yMean);

        sampleVarianceX += ((dataSetX[i] - xMean) ** 2);
        
        sampleVarianceY += ((dataSetY[i] - yMean) ** 2);

    }
    
    const standardDeviationXY = Math.sqrt(sampleVarianceY * sampleVarianceX);

    const correlationCoefficient = sigFigify(covariance /  standardDeviationXY);

    return sigFigify(correlationCoefficient);


}


function makeNoOverflowSection(id) {

    const phantomDiv = document.createElement("div");

    phantomDiv.id = GRAPHCLASSES.graphCanvas+"noOverflow"+id;

    phantomDiv.style.width = Constants.CANVASWIDTH+"px";

    phantomDiv.style.height = Constants.CANVASHEIGHT+"px";

    phantomDiv.style.overflow = "hidden";

    phantomDiv.style.position = "relative";

    document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(phantomDiv);



}

function find2DGraphScale() {

    return (Constants.CANVASWIDTH + Constants.CANVASHEIGHT) / (GraphDefaults.SIDELENGTH * 2);

}

function findHeightGraphScale() {

    return (Constants.CANVASHEIGHT / GraphDefaults.SIDELENGTH);

}

function findWidthGraphScale() {

    return (Constants.CANVASWIDTH / GraphDefaults.SIDELENGTH);

}

function setGraphWidth(width) {

    const defaultFactor = GraphDefaults.GRAPHPADDING / GraphDefaults.PARENTSIDELENGTH;

    const padding = width * defaultFactor;

    Constants.CANVASWIDTH = GraphDefaults.SIDELENGTH * (width - 2 * padding) / GraphDefaults.PARENTSIDELENGTH;

}

function setGraphHeight(height) {

    const defaultFactor = GraphDefaults.GRAPHPADDING / GraphDefaults.PARENTSIDELENGTH;

    const padding = height * defaultFactor;

    Constants.CANVASHEIGHT = GraphDefaults.SIDELENGTH * (height - 2 * padding) / GraphDefaults.PARENTSIDELENGTH;

}


//##############################################
//CODE TESTING 
//##############################################



function addLabelsToChecklist(names, valueNames, parentId, type) {

    if (names.length != valueNames.length) return;

    for (let i = 0; i < names.length; i++) {

        const optionLabel = document.createElement("label");

        optionLabel.className = "checklistLabel";

        document.getElementById(parentId).append(optionLabel);

        const optionInput = document.createElement("input");

        optionInput.className = "radioSelect";

        optionInput.type = type;

        optionInput.name = parentId;

        optionInput.value = valueNames[i];

        optionInput.checked = false;

        if (valueNames[i] == "null") {

            optionInput.checked = true;

        }

        optionLabel.append(optionInput);
        
        optionLabel.append(names[i]);

    }

}

names = ["Option 1", "Option 2"]




setTargetDiv("testDiv")


//renderGraph("bar", "Department")





//setInterval(returnValue, 1000)




//###########################################
//DEMO CODE
//###########################################

resizeWindow();

setInterval(resizeWindow, 100)



function returnValue(id) {

    const form = document.getElementById(id);

    const data = new FormData(form);

    const selectedItem = data.get(id);

    return selectedItem;

}


let parentDataKeys = Object.keys(parentData);

parentDataKeys.splice(parentDataKeys.indexOf("parentItem"), 1);

dataSort(parentDataKeys);



let parentDataValues = [...parentDataKeys]

parentDataValues.push("null");

parentDataKeys.push("LEAVE EMPTY");

let lastSelectedGraph = "null";


let lastRenderedGraphId = "no0";

let lastGraphType = "";



let demoDataRaw = true;


function switchDemoData() {

    if (demoDataRaw) {
        
        setParentData(processedDemoData);

        setSetting("RAW", false)

    } else {

        setParentData(demoData);

        setSetting("RAW", true)

    }

    parentDataKeys = Object.keys(parentData);

    parentDataKeys.splice(parentDataKeys.indexOf("parentItem"), 1);

    dataSort(parentDataKeys);

    parentDataValues = [...parentDataKeys]

    parentDataValues.push("null");

    parentDataKeys.push("LEAVE EMPTY");

    demoDataRaw = !demoDataRaw;

    resetLabels();

}





function renderAfterFormChange() {

    let INPUTS = [];

    let HEADERS = []

    if (demoDataRaw) {

        INPUTS = [...GRAPHRAWINPUTS]
        HEADERS = [...GRAPHRAWHEADERS]

    } else {

        INPUTS = [...GRAPHPROCESSEDINPUTS]
        HEADERS = [...GRAPHPROCESSEDHEADERS]

    }
    
    const currentGraphType = returnValue("graphTypesChecklist");
    
    let currentData1 = returnValue("data1Checklist");
    
    let currentData2 = returnValue("data2Checklist");
    
    let currentData3 = returnValue("data3Checklist");
    
    if (lastGraphType != currentGraphType) {

        currentData1 = "null";

        currentData2 = "null";

        currentData3 = "null";

    }
    
    for (let i = 0; i < successfulGraphIds.length; i++) {
        
        destroyGraph(successfulGraphIds[i]);
        
    }
    
    const graphTypeId = SUPPORTEDGRAPHS.indexOf(currentGraphType);

    for (let i = 0; i < INPUTS[graphTypeId].length; i++) {
    
        if (INPUTS[graphTypeId][i] == "checkbox") {
        
            const id = "data"+(i+1)+"Checklist"

            const form = document.getElementById(id);

            const data = new FormData(form);

            const selectedItem = data.getAll(id);

            
            if (i == 0) currentData1 = selectedItem;

            if (i == 1) currentData2 = selectedItem;

            if (i == 2) currentData3 = selectedItem;

        }
        
        if (INPUTS[graphTypeId][i] == "text") {

            try {

                if (i == 0) currentData1 = Number(currentData1);

                if (i == 1) currentData2 = Number(currentData2);

                if (i == 2) currentData3 = Number(currentData3);

            } catch {

                return;

            }

            
        }

    } 
    

    renderGraph(currentGraphType, currentData1, currentData2, currentData3)

    for (let i = 0; i < successfulGraphIds.length; i++) {
        try {

            document.getElementById(GRAPHCLASSES.graphParent+(successfulGraphIds[i])).classList.remove("bordered"); 

        } catch {


        }

    }

    //resetDefaultLabels(); 
    
    if (lastGraphType != currentGraphType) {

        document.getElementById("data1Checklist").innerHTML = "";

        document.getElementById("data2Checklist").innerHTML = "";

        document.getElementById("data3Checklist").innerHTML = "";

        for (let i = 0; i < INPUTS[graphTypeId].length; i++) {

            document.getElementById("data"+(i+1)+"Checklist").innerHTML = "";
        
            document.getElementById("data"+(i+1)+"Title").innerHTML = HEADERS[graphTypeId][i];



                if (INPUTS[graphTypeId][i] != "none") {

                    addLabelsToChecklist(parentDataKeys, parentDataValues, ("data"+(i+1)+"Checklist"), INPUTS[graphTypeId][i])

                    if (INPUTS[graphTypeId][i] == "text") {

                        const optionInput = document.createElement("input");

                        optionInput.className = "textInput";

                        document.getElementById(("data"+(i+1)+"Checklist")).innerHTML = ""

                        //optionInput.className = "radioSelect";

                        optionInput.type = "text";

                        optionInput.name = ("data"+(i+1)+"Checklist");

                        document.getElementById("data"+(i+1)+"Checklist").appendChild(optionInput);

                    }

                }

        }

        lastGraphType = currentGraphType;

    }




}

function resetLabels() {

    document.getElementById("data1Checklist").innerHTML = "";

    document.getElementById("data2Checklist").innerHTML = "";

    document.getElementById("data3Checklist").innerHTML = "";

} 

resetLabels();

addLabelsToChecklist(SUPPORTEDGRAPHNAMES, SUPPORTEDGRAPHS, "graphTypesChecklist", "radio")

const graphTypesChecklist = document.getElementById("graphTypesChecklist");

document.getElementById("graphTypesChecklist").addEventListener('change', (event) => {
    event.preventDefault();
    renderAfterFormChange();
});

document.getElementById("data1Checklist").addEventListener('change', (event) => {
    event.preventDefault();
    renderAfterFormChange();
});

document.getElementById("data2Checklist").addEventListener('change', (event) => {
    event.preventDefault();
    renderAfterFormChange();
});

document.getElementById("data3Checklist").addEventListener('change', (event) => {
    event.preventDefault();
    renderAfterFormChange();
});

document.getElementById("switchData").addEventListener('click', (event) => {
    event.preventDefault();
    switchDemoData();
    if (!demoDataRaw) {

        document.getElementById("switchData").innerHTML = "Try it with Raw Data"

    } else {

        document.getElementById("switchData").innerHTML = "Try it with Processed Data"

    }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
  }
});

//switchDemoData();

setGraphHeight(800);

setGraphWidth(800);






















