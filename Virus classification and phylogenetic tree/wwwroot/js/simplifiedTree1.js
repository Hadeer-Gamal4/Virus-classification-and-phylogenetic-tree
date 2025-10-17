// ================= TREE GENERATION AND RESIZE =================
document.addEventListener('DOMContentLoaded', function () {
    function generateFullViewTree() {
        const data = {
            name: "Virus Phylogenetic",
            children: [
                // Virus Family Alpha  
                {
                    name: "Virus Family Alpha",
                    children: [
                        {
                            name: "Variant A1",
                            children: [
                                {
                                    name: "Subvariant A1.1",
                                    children: [
                                        { name: "Sample A1.1.1" },
                                        { name: "Sample A1.1.2" },
                                        { name: "Sample A1.1.3" }
                                    ]
                                },
                                {
                                    name: "Subvariant A1.2",
                                    children: [
                                        { name: "Sample A1.2.1" },
                                        { name: "Sample A1.2.2" },
                                        { name: "Sample A1.2.3" }
                                    ]
                                }
                            ]
                        },
                        {
                            name: "Variant A2",
                            children: [
                                { name: "Sample A2.1" },
                                { name: "Sample A2.2" },
                                {
                                    name: "Subvariant A2.3",
                                    children: [
                                        { name: "Sample A2.3.1" },
                                        { name: "Sample A2.3.2" }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                // Virus Family Beta  
                {
                    name: "Virus Family Beta",
                    children: [
                        {
                            name: "Variant B1",
                            children: [
                                { name: "Sample B1.1" },
                                { name: "Sample B1.2" },
                                { name: "Sample B1.3" }
                            ]
                        },
                        {
                            name: "Variant B2",
                            children: [
                                {
                                    name: "Subvariant B2.1",
                                    children: [
                                        { name: "Sample B2.1.1" },
                                        { name: "Sample B2.1.2" }
                                    ]
                                },
                                {
                                    name: "Subvariant B2.2",
                                    children: [
                                        { name: "Sample B2.2.1" },
                                        { name: "Sample B2.2.2" }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                // Virus Family Gamma  
                {
                    name: "Virus Family Gamma",
                    children: [
                        {
                            name: "Variant G1",
                            children: [
                                { name: "Sample G1.1" },
                                { name: "Sample G1.2" }
                            ]
                        },
                        {
                            name: "Variant G2",
                            children: [
                                {
                                    name: "Subvariant G2.1",
                                    children: [
                                        { name: "Sample G2.1.1" },
                                        { name: "Sample G2.1.2" }
                                    ]
                                },
                                {
                                    name: "Subvariant G2.2",
                                    children: [
                                        { name: "Sample G2.2.1" },
                                        { name: "Sample G2.2.2" }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        };

        // Calculate dimensions based on window size  
        const windowWidth = window.innerWidth * 0.9;
        const windowHeight = window.innerHeight * 0.8;
        const margin = { top: 40, right: 20, bottom: 40, left: 180 };

        // Adjust width to prevent horizontal scrolling  
        const width = Math.min(windowWidth - margin.left - margin.right, 1200);
        const height = Math.min(windowHeight - margin.top - margin.bottom, 800);

        // Create SVG container  
        const svg = d3.select("#tree-container")
            .html("") // Clear previous content  
            .append("svg")
            .attr("width", width + margin.left + margin.right)
            .attr("height", height + margin.top + margin.bottom)
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        // Create tree layout with compact mode  
        const treeLayout = d3.tree()
            .size([height, width])
            .separation((a, b) => (a.parent === b.parent ? 1 : 0.8));

        const root = d3.hierarchy(data);
        treeLayout(root);

        // Create curved links  
        svg.selectAll(".link")
            .data(root.links())
            .enter().append("path")
            .attr("class", "link")
            .attr("d", d3.linkHorizontal()
                .x(d => d.y)
                .y(d => d.x))
            .attr("stroke", "#999")
            .attr("stroke-width", 1.5)
            .attr("fill", "none");

        // Create node groups  
        const nodes = svg.selectAll(".node")
            .data(root.descendants())
            .enter().append("g")
            .attr("class", "node")
            .attr("transform", d => `translate(${d.y},${d.x})`);

        // Add colored circles  
        nodes.append("circle")
            .attr("r", d => d.data.children ? 6 : 4)
            .attr("fill", d =>
                d.depth === 0 ? "#ff7f0e" :  // Root - orange  
                    d.depth === 1 ? "#1f77b4" :  // Families - blue  
                        d.depth === 2 ? "#2ca02c" :  // Variants - green  
                            d.depth === 3 ? "#d62728" :  // Subvariants - red  
                                "#9467bd"                    // Samples - purple  
            )
            .attr("stroke", "#fff")
            .attr("stroke-width", 1.5);

        // Add text labels with smart positioning  
        nodes.append("text")
            .attr("dy", d => d.children ? "-0.5em" : "0.35em") // Adjust vertical alignment
            .attr("x", d => d.children ? -12 : 12) // Position text relative to the node
            .style("text-anchor", d => d.children ? "end" : "start")
            .style("font-size", "12px")
            .style("font-family", "Arial, sans-serif")
            .style("cursor", "pointer") // Add pointer cursor for links
            .text(d => d.data.name)
            .on("click", d => {
                if (!d.children) { // Only route for leaf nodes
                    window.location.href = `Details.html?virus=${encodeURIComponent(d.data.name)}`;
                }
            })
            .call(wrapText, 100); // Wrap long texts

        // Text wrapping function  
        function wrapText(text, width) {
            text.each(function () {
                const text = d3.select(this);
                const words = text.text().split(/\s+/).reverse();
                let word;
                let line = [];
                let lineNumber = 0;
                const lineHeight = 1.2; // Adjust line height for better spacing  
                const y = text.attr("y");
                const dy = parseFloat(text.attr("dy")) || 0;
                let tspan = text.text(null).append("tspan")
                    .attr("x", text.attr("x"))
                    .attr("y", y)
                    .attr("dy", `${dy}em`);

                while ((word = words.pop())) {
                    line.push(word);
                    tspan.text(line.join(" "));
                    if (tspan.node().getComputedTextLength() > width) {
                        line.pop();
                        tspan.text(line.join(" "));
                        line = [word];
                        tspan = text.append("tspan")
                            .attr("x", text.attr("x"))
                            .attr("y", y)
                            .attr("dy", `${++lineNumber * lineHeight + dy}em`)
                            .text(word);
                    }
                }
            });
        }
    }
    // Handle window resize  
    window.addEventListener('resize', generateFullViewTree);

    // Initial generation  
    generateFullViewTree();

    //------------------------------------------------------------------------------
    function adjustTreeContainer() {
        const headerHeight = document.querySelector('header').offsetHeight;
        const footerHeight = document.querySelector('.fixed-footer').offsetHeight;
        const treeContainer = document.getElementById('tree-container');

        // Calculate available height  
        const availableHeight = window.innerHeight - headerHeight - footerHeight - 40; // 40px for margins/padding  
        treeContainer.style.height = `${availableHeight}px`;

        // Regenerate tree if needed  
        if (window.treeFunction) {
            window.treeFunction();
        }


        // Run on load and resize  
        window.addEventListener('load', adjustTreeContainer);
        window.addEventListener('resize', adjustTreeContainer);

        // Store your tree generation function in window  
        window.treeFunction = generateFullViewTree; // Your existing tree function    
    }
});

// ================= DROPDOWN AND SIMPLIFY MENU =================
document.addEventListener('DOMContentLoaded', function () {
    const simplifyBtn = document.getElementById('simplify-btn');
    if (simplifyBtn) {
        simplifyBtn.addEventListener('click', function () {
            window.location.href = 'simplified_1.html';
        });
    }

    document.querySelectorAll('#simplify-menu a').forEach(function (item) {
        item.onclick = function (e) {
            e.preventDefault();
            var method = this.getAttribute('data-method');
            window.location.href = 'simplified_2.html?method=' + encodeURIComponent(method);
        };
    });
});

// ================= USER INPUT FIELD HANDLING =================
document.addEventListener('DOMContentLoaded', function () {
    const simplifyMenuLinks = document.querySelectorAll('#simplify-menu a');
    const userInputContainer = document.getElementById('user-input-container');
    const userInputLabel = document.getElementById('user-input-label');
    const userInput = document.getElementById('user-input');
    const userInputSubmit = document.getElementById('user-input-submit');
    let selectedMethod = null;


    simplifyMenuLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            document.getElementById('user-input-container').style.display = 'block';
            document.getElementById('user-input-label').textContent = `Enter ${link.textContent.toLowerCase()}:`;
        });
    });

    userInputSubmit.addEventListener('click', function () {
        // Navigate to the next page (ignore input value)
        window.location.href = './simplified_2.html';
    });

    userInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            userInputSubmit.click();
        }
    });
});

