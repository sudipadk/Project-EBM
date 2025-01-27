/** */

/** a function to combine class names @param strings */
export function cns(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
}