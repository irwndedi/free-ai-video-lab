export function acting(t, kid, speaking, level) {
    let tilt, nod, blink, brow, smile, mouth, gaze;
    if (t < 5) {
        tilt = 0;
        nod = 0;
        blink = 0;
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 5) / 3);
        mouth = 0;
        gaze = 0;
    } else if (t < 13.25) {
        tilt = 0;
        nod = 0;
        blink = 0;
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 13.25) / 4);
        mouth = 0;
        gaze = 0;
    } else if (t < 19) {
        tilt = 0;
        nod = 0.1 * Math.sin(2 * Math.PI * (t - 13.25) / 5.75);
        blink = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 13.25) / 5.75);
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 13.25) / 5.75);
        mouth = 0;
        gaze = 0;
    } else if (t < 19.8) {
        tilt = 0;
        nod = 0;
        blink = 0;
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 19) / 0.8);
        mouth = 0;
        gaze = 0;
    } else if (t < 23) {
        tilt = 0;
        nod = 0;
        blink = 0;
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 19.8) / 3.2);
        mouth = 0;
        gaze = 0;
    } else if (t < 23.18) {
        tilt = 0;
        nod = 0;
        blink = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 23) / 0.38);
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 23) / 0.38);
        mouth = 0;
        gaze = 0;
    } else if (t < 25.5) {
        tilt = 0;
        nod = 0;
        blink = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 23.18) / 2.32);
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 23.18) / 2.32);
        mouth = 0;
        gaze = 0;
    } else if (t < 26) {
        tilt = 0;
        nod = 0;
        blink = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 25.5) / 0.5);
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 25.5) / 0.5);
        mouth = 0;
        gaze = 0;
    } else {
        tilt = 0;
        nod = 0;
        blink = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 26) / 0.5);
        brow = 0;
        smile = 0.2 + 0.05 * Math.sin(2 * Math.PI * (t - 26) / 0.5);
        mouth = 0;
        gaze = 0;
    }
    const pulse=(t0,d)=>Math.exp(-(((t-t0)/d)**2))
    const wait=Math.min(1,Math.max(0,(t-25.92)/.81))
    const peaks=kid?[12.6,15.1,17.24,19.53,20.94,22.52,23.26,25.42]:[1.15,3.54,6.85,13.15,14.63,16.53,19.25,21.64,24.7,26.3]
    blink=Math.max(blink*.72,wait,...peaks.map(a=>pulse(a,.071)))
    if(kid){
        tilt=-.063+.11*pulse(20.87,.49)-.071*pulse(23.5,.6)
        brow=-.42-.28*pulse(24,.73)
        nod+=.21*pulse(21.73,.43)-.108*pulse(24.1,1.3)
        gaze=-.52+.9*pulse(21.8,.45)
    }else{
        tilt=.064*Math.cos(t*1.4)-.1*pulse(18.3,.8)
        brow=.69*pulse(4.08,.62)+.85*pulse(18.3,1.2)-.52*pulse(25.76,.65)
        gaze=.54-.72*pulse(3.2,1.1)
    }
    smile+=.52*wait+.38*pulse(kid?25.8:17.8,1.32)
    mouth=speaking?Math.min(1,level*1.29):0
    return {tilt,nod,blink,brow,smile,mouth,gaze}
}
