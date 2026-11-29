# ShanTech Pro

## Introduction

### Welcome!

ShanTech Pro is a graphing engine designed for maximum compatability. It is created not as a standalone tool, but rather as a way to implement graphs in your own projects! 
It is highly customizable, with currently 12 different graph types, 14 different variations, and has the capability to process raw data. 

### Downloads

ShanTech Pro is still in active developement, but the beta version is ready! You may download it [here](https://github.com/Imeanbusiness/ShanTechPro/archive/refs/heads/Releases.zip). If you want to see it in action, you can view it from the live demo suite [here](https://imeanbusiness.github.io/ShanTechPro/). The demo suite comes with a set of __randomly generated and completely fake__ datasets that were pre-prepared. 

### Why ShanTech Pro?

ShanTech Pro was designed for high compatability and customizability, which is why it was built in the most basic framework - html, css, and js. The only essential files are the engine.js file (it's all condensed together to be compatible with file:// projects too.) and the stpcore.css file, which contain the core engine logic and the basic styling for the engine respectively. There is no need for annoying dependencies, or complex installations. It is designed to be plug and play!

## The Demo

![demoImage](demoImages/demo1.png)

### Graph Choices

On the left side, there are 12 choices for your graph types. __Select this before getting started__. Note that this will reset the data headers you have already selected.

### Data Header Choices

The next 3 checklists display choices for headers. Depending on the graph, these will accept different types of data. They will either accept, only quantative data, categorical data, or a number. These will be implied in the checklist's title. 

### Try it With Processed Data

ShanTech Pro accepts both raw and processed data. __Raw data is always preferred__, but this allows you to test the graphing capabilities with a processed version of the demo dataset. You can always change it back by clicking it again. 

### See the Data for Yourself

See the raw and processed demo datasets for yourself! You can compare this to the graphs generated, if you'd like. Feel free to give me any feedback.

### The Graph

Finally, the graph will generate on the right side. If you've picked something wrong (like trying to put a catergorical dataset into a numerical parameter), no graph will appear. 

## Using ShanTech Pro

### Architecture 

ShanTech Pro was designed with compatability in mind. The graphs must be called in js or some form of js language as that is how it was built. Settings are to be changed through function calls that will be elaborated on below. 

### Rendering Graphs

To render graphs, one must use the __renderGraph()__ function. The syntax goes as __renderGraph(Function ID, Parameter 1, Parameter 2, Parameter 3).__ Parameter 2 and Parameter 3 are never required, but failing to enter _Parameter 1_ may result in errors, since all graphs require at least 1 parameter. __Function IDs are the IDs of the graphs which are listed below.__ __Parameter values are generally strings. They are the name of the headers of your data.__ For example, if you had a dataset with the tile of or header of "Grade Average", then you parameter would be "Grade Average". 

### Formatting Your Full Dataset

![demoData](demoImages/demoData.png)

Your full dataset should be a dictionary that contains __array type data__, with __1 extra item named "parentItem".__ _parentItem_ should be set to who the data belongs to, like students or employees. They should be singular, and are used in titles as placeholders. _demoData_ and _processedDemoData_ are in the js file by default. Feel free to remove them, but make sure to set the parentData to something else.

### Setting Where the Graph is Rendered

ShanTech Pro does not include a native shortcut to position the graphs. However, all graphs __have a unique ID that allows you to select each and restyle them.__ Their names can be accessed through the _successfulGraphIds_ array, which lists the ids of all graphs on screen. You may also want to insert your graphs into a certain div. You can do this by using the __setTargetDiv(id)__ function. __Input the ID of your div, and then call the rendering function.__

### Removing Graphs

To remove a graph, use the __destroyGraph(id)__ function. It will remove just the graph from the webpage, but most importantly, it removes their id from the _successfulGraphIds_ array. It will only destroy divs that are in the _successfulGraphIds_ array, in fact.

### Customization

You may set custom settings using the __setSetting(settingName, settingValue)__ function. __settingName must always be a string that corresponds to an available setting__, but __settingValue depends on the setting.__ Most customization can be done through here, but there are some functions that can be used for settings that are not as simple as using variables. You may also adjust them in the JS file listed under _Constants_. Below is listed the different setting names, their required types, and what they do:

__CANVASWIDTH:__ Requires a __float.__ Determines the height of where the graph is drawn. __This DOES NOT include the axis.__ __Default: 700__

__CANVASHEIGHT:__ Requires a __float.__ Determines the width of where the graph is drawn. __This DOES NOT include the axis.__ __Default: 700__

__SIGFIGCONSTANT:__ Requires an __int.__ Determines how many __significant figures__ values should be rounded to. This is sometimes overriden. __Set to 0 to use rounding instead.__ __Default: 3__

__DECIMALPLACESCONSTANT:__ Requires an __int.__ Determines how many __decimal places__ values should be rounded to. It only kicks in if __SIGFIGCONSTANT is set to 0.__ __Default: 3__

__DISTRIBUTIONVALUES:__ Requires an __int.__ Determines how many Z values are used in the normal distribution graph. __Default: 4__

__AXISLINES:__ Requires an __int.__ Determines how many Y axis lines there are. Some graphs override this. __Default: 11__

__SORT:__ Requires a __boolean.__ Determines whether axis labels should be sorted in alphabetical order or not. _true_ sorts it, _false_ sorts it based on a first come first serve basis. __Default: true__

__RAW:__ Requires a __boolean.__ If your data is raw, set it to _true._ If your data is processed, set it to _false._ Processing is altered based on this setting. __Default: true__

__ADJUSTEDSCATTERPLOTS:__ Requires a __boolean.__ Set to _true_ if you want your scatterplot's axis to be adjusted to the lowest value in the dataset. Set to _false_ if you would prefer for the axis to start at 0, set to _false._ __Default: true__

__LINEOFBESTFIT:__ Requires a __boolean.__ Set to _true_ if you would like a line of best fit. Set to _false_ if not. __Default: true__

__CUSTOMNAME:__ Requires a __string.__ Allows you to set a custom graph title. Set it to _"null"_ if you prefer automatic. __Default: "null"__

There are some functions that allow you to adjust settings that are kept seperate from _setSetting()._ They are listed below:

__setParentData(parentData):__ Requires a __dictionary.__ Sets the data to be used for graphing.

__setGraphHeigh(height):__ Requires a __float.__ Allows you to set a height for the entire graph, not just the canvas. __This includes the axis.__

__setGraphHeigh(width):__ Requires a __float.__ Allows you to set a width for the entire graph, not just the canvas. __This includes the axis.__

## Graph Types

### Explanation Structure

The graphs will be detailed in what parameters they require, their use cases, how to call them with the __renderGraph()__ function, and how they work. These functions will be futher explained in the future. Here's how they'll look:

Parameters: required, (optional) or required, (optional) [If there is an "or", it means that it is different based on raw and processed data. Raw will always be first. ]

Use Cases: use cases

Function ID: "id"

Explanation: explanation

### Bar Graph

![barDemo](demoImages/barDemo.png)

Parameters: Categorical Dataset, (Categorical Dataset) or Categorical Dataset, Quantitative Dataset

Use Cases: Comparison

Function ID: "bar"

Explanation: Bar graphs are a basic way to compare and contrast different categories, like departments and types. If using raw data, you are required to use __1 categorical dataset__. You may choose __1 more to make a stacked bar chart__. If using processed data, you are required to use __1 categorical dataset__ to represent the different categories, and __1 quantitative dataset__ that matches with the categories. Stacking does not work with processed data.

### Scatterplot Graph

![scatterplotDemo](demoImages/scatterplotDemo.png)

Parameters: Quantitative Dataset, Quantitative Dataset, (Categorical Dataset)

Use Cases: Relation

Function ID: "scatterplot"

Explanation: Scatterplot graphs are excellent for comparing and relating different quantative datasets. In ShanTech Pro, __a best line of fit can be toggled on and off in the settings. It is on by default.__ You must choose __2 quantitative datasets__ to represent the X axis and Y axis respectively. If the data is raw, and the datasets are matched up, you may also choose __1 categorical dataset__ to color each point with its category.

### Pie Graph

![pieDemo](demoImages/pieDemo.png)

Parameters: Categorical Dataset or Categorical Dataset, Quantitative Dataset

Use Cases: Comparison

Function ID: "pie"

Explanation: Pie graphs are another way to compare and contrast different categories, but are better at doing so at a relative scale. If using raw data, you are required to use __1 categorical dataset__. If using processed data, you are required to use __1 categorical dataset__ to represent the different categories, and __1 quantitative dataset__ that matches with the categories.

### Ogive Graph

![ogiveDemo](demoImages/ogiveDemo.png)

Parameters: Quantitative Dataset, Numbers

Use Cases: Spread

Function ID: "ogive"

Explanation: Ogive graphs are a way to determine cumulative frequencies, and allows us to see relative trends more easily. This graph accepts __1 quantative dataset__ for the data to compare and __1 integer__ that dictates the amount of classes. ShanTech Pro's Ogive graphs are __left inclusive__. 

### Normal Distribution Graph

![normalDistributionDemo](demoImages/normalDistributionDemo.png)

Parameters: Quantitative Dataset

Use Cases: Spread

Function ID: "normalDistribution"

Explanation: Normal Distributions allows us to see the spread of data, but are potentially oversimplified; instead, these are useful to see how the data deviates. With the center being at the mean and the axis being calibrated to the standard deviation, this graph is useful to guage how spread out a dataset is. The Y Axis is calibrated to the sample size. This graph accepts __1 Quantative Dataset__.

### Histogram Graph

![histogramDemo](demoImages/histogramDemo.png)

Parameters: Quantitative Dataset, Numbers

Use Cases: Spread

Function ID: "histogram"

Explanation: Histogram graphs are similar to Ogive graphs in the way that they divide a data range into classes to guage the spread of the data. They are non-cumalative however and are instead using bars. This graph accepts __1 quantative dataset__ for the data to compare and __1 integer__ that dictates the amount of classes. ShanTech Pro's histogram graphs are __left inclusive__. 

### Dot Plot Graph 

![dotPlotDemo](demoImages/dotPlotDemo.png) 

Parameters: Categorical Dataset, Quantitative Dataset

Use Cases: Relation

Function ID: "dotPlot"

Explanation: Dot plots are traditionally made more like bar graphs. However, we already have bar graphs, so that would be redundant to program. Instead, dot plots in this case are treated more like scatterplots, but with a Categorical Dataset as the X axis. This shows the different spreads and points over each category like a scatterplot, but a line of best fit cannot be drawn. It requires __1 Categorical Dataset__ as its X axis, and __1 Quantative Dataset__ for its Y axis. 

### Box Plot Graph

![boxPlotDemo](demoImages/boxPlotDemo.png) 

Parameters: Categorical Dataset, Quantitative Dataset

Use Cases: Spread

Function ID: "boxPlot"

Explanation: Box plots are treated like dot plots, but we draw a line in the box where the median is. The box represents the 25th and 75th percentile values. Finally, the whiskers show the minimum and maximum values. However, in this case, the values are being distributed based on the subject's category. Note that this graph works well with larger datasets, and can fail to function properly with a small sample size (ie. 1-4 per category). It requires __1 Categorical Dataset__ as its X axis, and __1 Quantative Dataset__ for its Y axis. 

### Line Graph

![lineDemo](demoImages/lineDemo.png) 

Parameters: Quantitative Dataset, (Quantitative Dataset)

Use Cases: Relation

Function ID: "line"

Explanation: This graph uses similar rendering logic to scatterplots, but instead only require 1 parameter. The line graph connects values on the X and Y axis. The required parameter is __1 Quantitative Dataset__, after which the __Y axis will be automatically set to the item's counts__, as shown in the example. For a custom Y axis, you will enter __1 Quantitative Dataset__. Note that if you are to do this, __there must be only one Y value that corresponds to the X value, like a function!__


### Frequency Polygon Graph

![ogiveDemo](demoImages/ogiveDemo.png)

Parameters: Quantitative Dataset, Numbers

Use Cases: Spread

Function ID: "frequencyPolygon"

Explanation: Frequency polygon graphs are like ogive graphs, but are __not cumalative__. They are similar to histograms, but built with lines instead. This graph accepts __1 quantative dataset__ for the data to compare and __1 integer__ that dictates the amount of classes. ShanTech Pro's frequency polygon graphs are __left inclusive__. 

### Funnel Graph

![funnelDemo](demoImages/funnelDemo.png)

Parameters: Categorical Dataset or Categorical Dataset, Quantitative Dataset

Use Cases: Comparison

Function ID: "funnel"

Explanation: Funnel graphs are good for visualising the flow of data through different categories. The graph will taper down through each category based on the relative frequency of each category. If using raw data, you are required to use __1 categorical dataset__. If using processed data, you are required to use __1 categorical dataset__ to represent the different categories, and __1 quantitative dataset__ that matches with the categories.

### Correlation Heatmap

![correlationHeatmapDemo](demoImages/correlationHeatmapDemo.png)

Parameters: Quantitative Datasets (select as many as you want)

Use Cases: Relation

Function ID: "correlationHeatmap"

Explanation: Correlation heatmap graphs are good for seeing how different datasets correlate quickly. This graph gives a coefficent from -1 to 1, for negative and positive correlation respectively. This is a special case where the parameter accepts an __array of quantitative datasets.__

## FAQ

### What are some suggested use cases?

This engine is suggested for projects that would like to render basic graphs on a website, like a data tracker.

### How can I report a bug, request a graph type, or want to contribute?

Submit it as an issue and I will implement it. Feel free to contact me on GitHub.

### Does my data ever get uploaded?

No, all processing is done locally, at least for this engine. 

### Can I run this completely offline?

Yes, you can, since all the processing is done on your machine and not a server.

### How big of a dataset can it handle?

1000 data points is my suggested maximum. 

### Can I use a copy for my own project?

You may! I'd prefer if you credited me though.

## Version History

### Beta (v0.1)

- Download: [v0.1](https://github.com/Imeanbusiness/ShanTechPro/archive/refs/heads/Releases.zip)

- Initial 12 types of graphs + 14 variations.

- Demo ready for testing. 

