//Constants

const Constants = {
    REFERENCESIZE: 1920*1080, //1080p optimized

    WINDOWRESIZEINTERVAL: 500, //Resize every 0.5 seconds

    CANVASSIDELENGTH: 700, //sidelength of graph canvas

    BARSECTIONCONSTANT: 2 //Add 2 spacers on the side
}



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

function renderGraph(type, data1, data2="null") {

    switch (type) {
        case "bar":
            barGraph(data1, data2);
            break;
    }

}

function barGraph(data1, data2) {

    if (data2 == "null") {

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

    }
}

function calculateBarWidth(count) {
    let trueCount = count+( (count+1)*0.5 /* add space between bars */ ) +Constants.BARSECTIONCONSTANT * 0.5;
    let section = Constants.CANVASSIDELENGTH / trueCount;

    graphSections = [section/2];

    for (let i = 0; i < count; i++) {
        graphSections.push(section/2)
        graphSections.push(section)
    }

    graphSections.push(section/2)
    graphSections.push(section/2) //Always add spacer at end

    return graphSections;

}

renderGraph("bar","Department")
