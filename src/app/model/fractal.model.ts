///
/// Copyright 2025 Erwin Müller <erwin@muellerpublic.de>
///
/// This file is part of gscalculator-frontend-angular. All rights reserved.
///
import { Gauge } from './gauge.model';
import { Denominator } from './denominator.model';

export interface Fractal {
	gauge: Gauge | null;
	phase: string | null;
	d0: Denominator | null;
	minValue: number | null;
	maxValue: number | null;
	lowerGreenValue: number | null;
	upperGreenValue: number | null;
}
