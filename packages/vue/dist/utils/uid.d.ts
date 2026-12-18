/**
 * Returns a process-unique id with the given prefix. Module scope keeps the
 * counter shared across every component instance (unlike `<script setup>`,
 * whose top-level code runs once per instance).
 */
export declare function nextId(prefix: string): string;
