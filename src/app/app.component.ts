import { AfterViewInit, Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NGXLogger } from 'ngx-logger';
import { FractalComponent } from './fractal/fractal.component';
import { Marker } from './model/marker.model';

@Component({
	standalone: true,
    selector: 'app-root',
    imports: [RouterOutlet, FractalComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {
	
    title = 'fraction';

    markers = signal<Marker[]>([]);
    
	constructor(private log: NGXLogger
	) {
	}

	ngOnInit() {
		this.log.debug(`[AppComponent] ngOnInit`);
	}

	ngAfterViewInit() {
		this.log.debug(`[AppComponent] ngAfterViewInit`);
        this.markers.set(JSON.parse(`        [
          {
            "project": "783ff32919800000",
            "fractal": {
              "gauge": {
                "id": "ℎ",
                "type": "action",
                "symbol": "ℎ",
                "m": {
                  "value": "",
                  "unit": "J·s",
                  "mantissa": 662606957,
                  "order": -33,
                  "sig": 9,
                  "dec": -42,
                  "unc": 2.9e-41
                }
              },
              "phase": "zero",
              "d0": {
                "value": 78,
                "logValue": 78.9810403423575,
                "node": true,
                "green": false,
                "gap": false,
                "inTolerance": true
              },
              "minValue": 1.8295978,
              "maxValue": 13.4925965,
              "lowerGreenValue": 3.01354957,
              "upperGreenValue": 8.19167702
            },
            "name": "m11a",
            "description": null,
            "measureString": "10",
            "measure": {
              "value": "10",
              "unit": "J·s",
              "mantissa": 1,
              "order": 2,
              "sig": 1,
              "dec": 1,
              "unc": "NaN"
            },
            "position": 0.9905201711787512,
            "fraction": {
              "values": [
                78,
                3,
                -3,
                3,
                -3,
                3,
                5
              ],
              "logs": [
                78.9810403423575,
                2.03865214675461,
                -2.0804124056118196,
                2.1748879739190468,
                -2.4239132830234333,
                3.471699556789735,
                4.239987023968143
              ],
              "max": 10
            },
            "phase": "zero"
          },
          {
            "project": "783ff32919800000",
            "fractal": {
              "gauge": {
                "id": "ℎ",
                "type": "action",
                "symbol": "ℎ",
                "m": {
                  "value": "",
                  "unit": "J·s",
                  "mantissa": 662606957,
                  "order": -33,
                  "sig": 9,
                  "dec": -42,
                  "unc": 2.9e-41
                }
              },
              "phase": "zero",
              "d0": {
                "value": 78,
                "logValue": 78.9810403423575,
                "node": true,
                "green": false,
                "gap": false,
                "inTolerance": true
              },
              "minValue": 1.8295978,
              "maxValue": 13.4925965,
              "lowerGreenValue": 3.01354957,
              "upperGreenValue": 8.19167702
            },
            "name": "m2",
            "description": null,
            "measureString": "12",
            "measure": {
              "value": "12",
              "unit": "J·s",
              "mantissa": 12,
              "order": 2,
              "sig": 2,
              "dec": 0,
              "unc": "NaN"
            },
            "position": 0.9378399133498334,
            "fraction": {
              "values": [
                78,
                3,
                -3,
                9,
                3,
                225,
                -6,
                3,
                17
              ],
              "logs": [
                78.87567982669967,
                2.283939790571358,
                -2.793061217011119,
                9.664693930801084,
                3.0089036582440514,
                224.62677083728155,
                -5.358638069524996,
                3.1183640702197057,
                16.8970194780192
              ],
              "max": 10
            },
            "phase": "zero"
          },
          {
            "project": "783ff32919800000",
            "fractal": {
              "gauge": {
                "id": "ℎ",
                "type": "action",
                "symbol": "ℎ",
                "m": {
                  "value": "",
                  "unit": "J·s",
                  "mantissa": 662606957,
                  "order": -33,
                  "sig": 9,
                  "dec": -42,
                  "unc": 2.9e-41
                }
              },
              "phase": "zero",
              "d0": {
                "value": 78,
                "logValue": 78.9810403423575,
                "node": true,
                "green": false,
                "gap": false,
                "inTolerance": true
              },
              "minValue": 1.8295978,
              "maxValue": 13.4925965,
              "lowerGreenValue": 3.01354957,
              "upperGreenValue": 8.19167702
            },
            "name": "m3aa",
            "description": null,
            "measureString": "5.55",
            "measure": {
              "value": "5.55",
              "unit": "J·s",
              "mantissa": 555,
              "order": 1,
              "sig": 3,
              "dec": -2,
              "unc": "NaN"
            },
            "position": 0.5555779916487467,
            "fraction": {
              "values": [
                78,
                18,
                -276,
                3,
                -6,
                3,
                3,
                -3,
                -9,
                -3
              ],
              "logs": [
                78.1111559832975,
                17.992733640323095,
                -275.24098571073677,
                2.6349965057197737,
                -5.47939959847214,
                3.8417181280121824,
                2.3760923442664095,
                -3.2056025945833286,
                -9.727503702242533,
                -2.7491269031827494
              ],
              "max": 10
            },
            "phase": "zero"
          },
          {
            "project": "783ff32919800000",
            "fractal": {
              "gauge": {
                "id": "ℎ",
                "type": "action",
                "symbol": "ℎ",
                "m": {
                  "value": "",
                  "unit": "J·s",
                  "mantissa": 662606957,
                  "order": -33,
                  "sig": 9,
                  "dec": -42,
                  "unc": 2.9e-41
                }
              },
              "phase": "threeHalf",
              "d0": {
                "value": 78,
                "logValue": 78,
                "node": true,
                "green": false,
                "gap": false,
                "inTolerance": true
              },
              "minValue": 8.19968844,
              "maxValue": 60.4696221,
              "lowerGreenValue": 13.5057921,
              "upperGreenValue": 36.7125494
            },
            "name": "m4",
            "description": null,
            "measureString": "20",
            "measure": {
              "value": "20",
              "unit": "J·s",
              "mantissa": 2,
              "order": 2,
              "sig": 1,
              "dec": 1,
              "unc": "NaN"
            },
            "position": 0.4432527252328313,
            "fraction": {
              "values": [
                78,
                -18,
                6,
                -3,
                12,
                -3,
                3,
                -33,
                3,
                -3
              ],
              "logs": [
                77.88650545046566,
                -17.62199161286514,
                5.290887895792845,
                -2.820428516357315,
                11.137625860348956,
                -2.319179006004624,
                2.9376297406210474,
                -32.06656537771139,
                2.1426246169189347,
                -2.3327005177274827
              ],
              "max": 10
            },
            "phase": "threeHalf"
          },
          {
            "project": "783ff32919800000",
            "fractal": {
              "gauge": {
                "id": "ℎ",
                "type": "action",
                "symbol": "ℎ",
                "m": {
                  "value": "",
                  "unit": "J·s",
                  "mantissa": 662606957,
                  "order": -33,
                  "sig": 9,
                  "dec": -42,
                  "unc": 2.9e-41
                }
              },
              "phase": "zero",
              "d0": {
                "value": 81,
                "logValue": 81,
                "node": true,
                "green": false,
                "gap": false,
                "inTolerance": true
              },
              "minValue": 36.7484541,
              "maxValue": 271.006044,
              "lowerGreenValue": 60.5287611,
              "upperGreenValue": 164.534231
            },
            "name": "m5",
            "description": null,
            "measureString": "75",
            "measure": {
              "value": "75",
              "unit": "J·s",
              "mantissa": 75,
              "order": 2,
              "sig": 2,
              "dec": 0,
              "unc": "NaN"
            },
            "position": 0.3428942172979603,
            "fraction": {
              "values": [
                81,
                -6,
                -6,
                3,
                3,
                -3,
                -5
              ],
              "logs": [
                80.68578843459592,
                -6.365138079586533,
                -5.4773799606568465,
                3.8268720091821726,
                2.4187540245534773,
                -3.4408840396074436,
                -4.536340217216231
              ],
              "max": 10
            },
            "phase": "zero"
          },
          {
            "project": "783ff32919800000",
            "fractal": {
              "gauge": {
                "id": "ℎ",
                "type": "action",
                "symbol": "ℎ",
                "m": {
                  "value": "",
                  "unit": "J·s",
                  "mantissa": 662606957,
                  "order": -33,
                  "sig": 9,
                  "dec": -42,
                  "unc": 2.9e-41
                }
              },
              "phase": "zero",
              "d0": {
                "value": 84,
                "logValue": 84,
                "node": true,
                "green": false,
                "gap": false,
                "inTolerance": true
              },
              "minValue": 738.112431,
              "maxValue": 5443.30191,
              "lowerGreenValue": 1215.75267,
              "upperGreenValue": 3304.75838
            },
            "name": "m6",
            "description": null,
            "measureString": "1000",
            "measure": {
              "value": "1000",
              "unit": "J·s",
              "mantissa": 1,
              "order": 4,
              "sig": 1,
              "dec": 3,
              "unc": "NaN"
            },
            "position": 0.2931052641727945,
            "fraction": {
              "values": [
                84,
                -5
              ],
              "logs": [
                83.58621052834559,
                -4.833375755075666
              ],
              "max": 10
            },
            "phase": "zero"
          }
        ]`));
	}

	
}
