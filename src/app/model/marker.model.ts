///
/// Copyright 2025 Erwin Müller <erwin@muellerpublic.de>
///
/// This file is part of gscalculator-frontend-angular. All rights reserved.
///
import { Measure } from './measure.model';
import { Fraction } from './fraction.model';
import { Fractal } from './fractal.model';

export interface Marker {
	project: string | null;
    fractal: Fractal | null;
	name: string | null;
	description: string | null;
	measureString: number | null;
	measure: Measure | null;
	position: number | null;
	fraction: Fraction | null;
	phase: string | null;
}
