///
/// Copyright 2025 Erwin Müller <erwin@muellerpublic.de>
///
/// This file is part of gscalculator-frontend-angular. All rights reserved.
///

import { Measure } from './measure.model';

export interface Gauge {
	id: string;
    type: string;
    symbol: string;
	m: Measure;
}
