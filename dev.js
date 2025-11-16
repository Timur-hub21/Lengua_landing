// dev.js
const { spawn } = require("child_process");

const ports = [3000, 3001, 3002, 3003, 3004, 3005, 3006, 3007, 3008, 3009];

// Функция для очистки портов параллельно
const killPorts = async () => {
    const killers = ports.map(
        (port) =>
            new Promise((resolve) => {
                const proc = spawn("npx", ["kill-port", port], { shell: false });

                // подавляем вывод ошибок, чтобы не спамить
                proc.stdout.on("data", () => { });
                proc.stderr.on("data", () => { });
                proc.on("close", () => resolve());
            })
    );

    await Promise.all(killers);
};

// Запуск Next.js dev-сервера
const runDev = () => {
    const dev = spawn("npx", ["next", "dev"], { stdio: "inherit", shell: false });

    const cleanup = () => {
        console.log("\nОстанавливаем dev-сервер...");
        try {
            process.kill(dev.pid, "SIGTERM");
        } catch { }
        process.exit();
    };

    process.on("SIGINT", cleanup);
    process.on("SIGTERM", cleanup);
    process.on("SIGTSTP", cleanup); // теперь Ctrl+Z тоже корректно останавливает
};

(async () => {
    console.log("Очищаем порты:", ports.join(", "));
    await killPorts();
    console.log("Порты освобождены, запускаем dev-сервер...");
    runDev();
})();
