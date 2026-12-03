

class CTSketch3DT {

    constructor() {
        this.id = 0;
        this.frameR = 60;
        this.student = "";
        this.globalStart = false;
        this.hasStarted = false;
    }

    
    
// only do this once
    initCanvas() {        
        let canvas = createCanvas(500, 500, WEBGL);
        canvas.parent('sketch-holder2');

        let h = select('#sketch-holder2');
        h.style('display', 'none');

        let gThis = this;

        new p5(function (p) {
            p.setup = function () {
                let canvas2 = p.createCanvas(500, 500, WEBGL);
                canvas2.parent('sketch-holder2');
            };

            p.draw = function () {
                // console.log(gThis, this);
                if (gThis.globalStart) {
                    if (!gThis.hasStarted) {
                        gThis.hasStarted = true;
                        gThis.setupF(p);
                    }
                   
                    gThis.drawF(p);
                }
               
            };
        });
    }

    startSketch(sk) {
        is3D = true;
        this.setCanvas( sk.student, sk.id, sk.frameR,);
        this.setFunctions(sk.setupF, sk.drawF);
        this.show();
    }

    setCanvas(student, id, fR = 60) {
        this.id = id;
        this.frameR = fR;
        this.student = student;
    }

    setFunctions(setupF, drawF) {
        this.setupF = setupF;
        this.drawF = drawF;
    }

    end() {
        is3D = false;
        this.hasStarted = false;
    }


    show() {
        let h1 = select('#sketch-holder');
        h1.style('display', 'none');

        let h2 = select('#sketch-holder2');
        h2.style('display', 'block');

        select("#studentName").html(this.student);
    }

    hide() {
        let h1 = select('#sketch-holder2');
        h1.style('display', 'none');

        let h2 = select('#sketch-holder');
        h2.style('display', 'block');

        this.end();
    }

}
