function base(arr, text, extra = {}) {
  return { array: [...arr], text, ...extra };
}

/* INSERTION */
export function insertionSort(arr) {
  const steps = [base(arr, "Initial array")];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) {
      steps.push(base(arr, `Comparing ${arr[j]} and ${key}`, { compare: [j, j + 1] }));
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  steps.push(base(arr, "Array sorted", { sorted: arr.map((_, i) => i) }));
  return steps;
}

/* BUBBLE */
export function bubbleSort(arr) {
  const steps = [base(arr, "Initial array")];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push(base(arr, "Comparing", { compare: [j, j + 1] }));
      if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
  steps.push(base(arr, "Array sorted", { sorted: arr.map((_, i) => i) }));
  return steps;
}

/* SELECTION */
export function selectionSort(arr) {
  const steps = [base(arr, "Initial array")];
  for (let i = 0; i < arr.length; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) {
      steps.push(base(arr, "Finding minimum", { compare: [min, j] }));
      if (arr[j] < arr[min]) min = j;
    }
    [arr[i], arr[min]] = [arr[min], arr[i]];
  }
  steps.push(base(arr, "Array sorted", { sorted: arr.map((_, i) => i) }));
  return steps;
}

/* QUICK */
export function quickSort(arr) {
  const steps = [base(arr, "Initial array")];
  function qs(l, r) {
    if (l >= r) return;
    let pivot = arr[r], i = l - 1;
    for (let j = l; j < r; j++) {
      steps.push(base(arr, `Compare with pivot ${pivot}`, { compare: [j], pivot: r }));
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    [arr[i + 1], arr[r]] = [arr[r], arr[i + 1]];
    qs(l, i);
    qs(i + 2, r);
  }
  qs(0, arr.length - 1);
  steps.push(base(arr, "Array sorted", { sorted: arr.map((_, i) => i) }));
  return steps;
}

/* MERGE */
export function mergeSort(arr) {
  const steps = [base(arr, "Initial array")];
  function ms(l, r) {
    if (l >= r) return;
    let m = Math.floor((l + r) / 2);
    steps.push(base(arr, `Dividing [${l}-${r}]`));
    ms(l, m);
    ms(m + 1, r);
    merge(l, m, r);
  }
  function merge(l, m, r) {
    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
      steps.push(base(arr, "Merging"));
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
  }
  ms(0, arr.length - 1);
  steps.push(base(arr, "Array sorted", { sorted: arr.map((_, i) => i) }));
  return steps;
}
