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
                "Customer Support",
                "Accounting",
                "Management",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Customer Support",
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

        graphItem.className = itemClass+" bordered";
        graphItem.id = itemClass + id;

        //before addition conditionals

        if (itemClass == "graphCanvas") {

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





function renderGraph(type, data1, data2="null") { //logic + rendering

    switch (type) {
        case "bar":
            barGraph(data1, data2);
            break;
    }

}






function barGraph(data1, data2) {

    const myId = "No"+graphRenderedTimes;

    if (data2 == "null") {

        const graphName = demoData.parentItem + " Count in Each " + data1;

        let data1Names = [];
        let data1Counts = [];

        if (!(Object.hasOwn(demoData,"Name"))) {
            console.log("Non existent data!");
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

        console.log(data1Names);
        console.log(data1Counts);

        console.log(calculateBarWidth(data1Names.length));

        const graphSections = calculateBarWidth(data1Names.length);

        makeGraph("center", "end", myId);

        document.getElementById(GRAPHCLASSES.graphTitle+ "Text" +myId).innerHTML = graphName;  

        document.getElementById(GRAPHCLASSES.yAxisTitle+ "Text" +myId).innerHTML = demoData.parentItem;

        document.getElementById(GRAPHCLASSES.xAxisTitle+ "Text" +myId).innerHTML = data1;

        finishBars(graphSections, data1Counts, data1Names, myId);
    }
}


renderGraph("bar","Department")

//bar graph functions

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

function finishBars(graphSections, dataCounts, dataNames, id) {

    //calculate lines

    const lines = 10

    lineInterval = Math.floor(Math.max(...dataCounts) / 8);

    if (lineInterval < 2) lineInterval = 1;

    for (i = 0; i < 10; i++) {
        const newLabel = document.createElement("p");

        newLabel.className = "variablePosition";

        newLabel.style.bottom = (i * Constants.CANVASSIDELENGTH / 10) + "px";

        newLabel.innerHTML = (i*lineInterval);

        document.getElementById(GRAPHCLASSES.yAxisLabels+id).appendChild(newLabel);

        if (i > 0) {
            const newLine = document.createElement("div");

            newLine.className = "graphLine variablePosition";

            newLine.style.bottom = (i * Constants.CANVASSIDELENGTH / 10) + "px";
            

            document.getElementById(GRAPHCLASSES.graphCanvas+id).appendChild(newLine);
        }

    }

}