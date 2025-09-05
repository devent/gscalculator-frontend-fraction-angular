///
/// Copyright 2025 Erwin Müller <erwin@muellerpublic.de>
///
/// This file is part of gscalculator-frontend-angular. All rights reserved.
///

export interface Fraction {
	values: number[] | null;
	logs: number[] | null;
	max: number | null;
}

export function createFraction(max: number = 10): Fraction {
	return {
		values: null,
		logs: null,
		max: max
	};
}
