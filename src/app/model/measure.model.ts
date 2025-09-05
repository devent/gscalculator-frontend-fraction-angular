///
/// Copyright 2025 Erwin Müller <erwin@muellerpublic.de>
///
/// This file is part of gscalculator-frontend-angular. All rights reserved.
///

export interface Measure {
	value: number | null;
	unit: string | null;
    mantissa: number | null;
    order: number | null;
	sig: number | null;
	dec: number | null;
	unc: number | null;
}
