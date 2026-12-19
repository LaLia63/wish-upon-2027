import { useEffect, useRef } from "react";
import rocketLaunchSound from "../assets/audio/Rocket_launch.mp3";
import explosionSound from "../assets/audio/Explosion.wav";
import { useAudioSettings } from "../context/useAudioSettings";

function Fireworks() {
  const canvasRef = useRef(null);
  const { effectsOn, muted } = useAudioSettings();
  const audioSettingsRef = useRef({ effectsOn, muted });
  const audioPoolsRef = useRef([]);

  useEffect(() => {
    audioSettingsRef.current = { effectsOn, muted };

    if (!effectsOn || muted) {
      audioPoolsRef.current.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });

      audioPoolsRef.current = [];
    }
  }, [effectsOn, muted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let rockets = [];
    let particles = [];
    let flashes = [];

    let width = 0;
    let height = 0;
    let lastTime = 0;

    const colors = [
      "#ffffff",
      "#fff2a6",
      "#ffd166",
      "#ff4fa3",
      "#ff6b6b",
      "#54e8ff",
      "#9b7bff",
      "#ff9f43",
    ];

    const random = (min, max) => Math.random() * (max - min) + min;

    const launchAudioPool = Array.from(
      { length: 8 },
      () => new Audio(rocketLaunchSound),
    );

    const explosionAudioPool = Array.from(
      { length: 10 },
      () => new Audio(explosionSound),
    );

    audioPoolsRef.current = [...launchAudioPool, ...explosionAudioPool];

    let launchAudioIndex = 0;
    let explosionAudioIndex = 0;

    const playSound = (pool, type, volume, playbackRate) => {
      if (
        !audioSettingsRef.current.effectsOn ||
        audioSettingsRef.current.muted
      ) {
        return;
      }

      const audioIndex =
        type === "launch" ? launchAudioIndex++ : explosionAudioIndex++;

      const audio = pool[audioIndex % pool.length];

      audio.pause();
      audio.currentTime = 0;
      audio.volume = volume;
      audio.playbackRate = playbackRate;

      audio.play().catch(() => {});
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launchRocket = (targetX, targetY) => {
      const startX = random(width * 0.1, width * 0.9);
      const startY = height + 10;

      const dx = targetX - startX;
      const dy = targetY - startY;
      const distance = Math.hypot(dx, dy);

      const speed = random(7.5, 10);

      rockets.push({
        x: startX,
        y: startY,
        vx: (dx / distance) * speed,
        vy: (dy / distance) * speed,
        targetX,
        targetY,
        trail: [],
        color: colors[Math.floor(random(0, colors.length))],
      });
      playSound(launchAudioPool, "launch", 0.15, random(0.9, 1.1));
    };

    const explode = (x, y, color) => {
      playSound(explosionAudioPool, "explosion", 0.25, random(0.9, 1.08));

      const patterns = ["peony", "ring", "willow"];
      const pattern = patterns[Math.floor(random(0, patterns.length))];

      const particleCount = Math.floor(random(65, 90));

      flashes.push({
        x,
        y,
        radius: 8,
        alpha: 1,
      });

      for (let i = 0; i < particleCount; i++) {
        const angle =
          pattern === "ring"
            ? (Math.PI * 2 * i) / particleCount
            : random(0, Math.PI * 2);

        let speed;

        if (pattern === "ring") {
          speed = random(3.5, 5);
        } else if (pattern === "willow") {
          speed = random(2, 5);
        } else {
          speed = random(1.5, 6.5);
        }

        const particleColor =
          pattern === "willow"
            ? "#ffd166"
            : Math.random() < 0.45
              ? color
              : colors[Math.floor(random(0, colors.length))];

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: pattern === "willow" ? 0.11 : random(0.035, 0.075),
          drag: pattern === "willow" ? 0.993 : random(0.982, 0.991),
          life: pattern === "willow" ? random(100, 150) : random(65, 115),
          maxLife: pattern === "willow" ? 150 : 115,
          size: random(1, 2.5),
          color: particleColor,
          trail: [],
          sparkle: Math.random() > 0.45,
        });
      }


      for (let i = 0; i < 15; i++) {
        const angle = random(0, Math.PI * 2);
        const speed = random(0.8, 3.5);

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.09,
          drag: 0.975,
          life: random(25, 55),
          maxLife: 55,
          size: random(0.5, 1.4),
          color: "#fff7d6",
          trail: [],
          sparkle: true,
        });
      }

      if (particles.length > 700) {
        particles.splice(0, particles.length - 700);
      }
    };

    const updateRockets = (step) => {
      rockets = rockets.filter((rocket) => {
        rocket.trail.push({ x: rocket.x, y: rocket.y });

        if (rocket.trail.length > 7) {
          rocket.trail.shift();
        }

        rocket.x += rocket.vx * step;
        rocket.y += rocket.vy * step;

        rocket.vy += 0.025 * step;

        if (rocket.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(rocket.trail[0].x, rocket.trail[0].y);

          for (let i = 1; i < rocket.trail.length; i++) {
            ctx.lineTo(rocket.trail[i].x, rocket.trail[i].y);
          }

          ctx.strokeStyle = rocket.color;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.55;
          ctx.lineCap = "round";
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffd6";
        ctx.shadowBlur = 18;
        ctx.shadowColor = rocket.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        const reachedTarget =
          Math.hypot(rocket.targetX - rocket.x, rocket.targetY - rocket.y) < 13;

        const falling = rocket.vy > 0 || rocket.y <= rocket.targetY;

        if (reachedTarget || falling) {
          explode(rocket.x, rocket.y, rocket.color);
          return false;
        }

        return true;
      });
    };

    const updateParticles = (step) => {
      particles = particles.filter((particle) => {
        particle.trail.unshift({
          x: particle.x,
          y: particle.y,
        });

        if (particle.trail.length > 3) {
          particle.trail.pop();
        }

        particle.vx *= Math.pow(particle.drag, step);
        particle.vy *= Math.pow(particle.drag, step);

        particle.vy += particle.gravity * step;

        particle.x += particle.vx * step;
        particle.y += particle.vy * step;

        particle.life -= step;

        if (particle.life <= 0) return false;

        const alpha = Math.max(0, particle.life / particle.maxLife);

        if (particle.trail.length > 0) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.trail[0].x, particle.trail[0].y);

          ctx.strokeStyle = particle.color;
          ctx.lineWidth = particle.size;
          ctx.lineCap = "round";
          ctx.globalAlpha = alpha * 0.45;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = particle.color;
        ctx.globalAlpha = alpha;
        ctx.fill();

        if (particle.sparkle && Math.random() > 0.88) {
          ctx.fillRect(particle.x - 2, particle.y, 4, 0.7);
        }

        return true;
      });

      ctx.globalAlpha = 1;
    };

    const updateFlashes = (step) => {
      flashes = flashes.filter((flash) => {
        flash.radius += 3 * step;
        flash.alpha -= 0.055 * step;

        if (flash.alpha <= 0) return false;

        const gradient = ctx.createRadialGradient(
          flash.x,
          flash.y,
          0,
          flash.x,
          flash.y,
          flash.radius,
        );

        gradient.addColorStop(0, `rgba(255,255,255,${flash.alpha})`);
        gradient.addColorStop(0.2, `rgba(255,245,210,${flash.alpha * 0.6})`);
        gradient.addColorStop(1, "rgba(255,255,255,0)");

        ctx.beginPath();
        ctx.arc(flash.x, flash.y, flash.radius, 0, Math.PI * 2);

        ctx.fillStyle = gradient;
        ctx.fill();

        return true;
      });
    };

    const animate = (time) => {
      const delta = lastTime ? time - lastTime : 16.67;
      const step = Math.min(delta / 16.67, 1.5);
      lastTime = time;

      ctx.save();

      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 0.22;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      updateRockets(step);
      updateParticles(step);
      updateFlashes(step);

      ctx.restore();

      animationId = requestAnimationFrame(animate);
    };

    let automaticTimer;

    const launchVolley = () => {
      const rocketCount = Math.floor(random(3, 7));

      for (let i = 0; i < rocketCount; i++) {
        const targetX = random(width * 0.12, width * 0.88);
        const targetY = random(height * 0.15, height * 0.55);

        launchRocket(targetX, targetY);
      }

      const nextDelay = random(2500, 6000);

      automaticTimer = setTimeout(launchVolley, nextDelay);
    };

    automaticTimer = setTimeout(launchVolley, 1000);

    const handleClick = (event) => {
      const hero = canvas.closest(".hero");

      if (!hero || !hero.contains(event.target)) return;

      const rect = canvas.getBoundingClientRect();

      const targetX = event.clientX - rect.left;
      const targetY = event.clientY - rect.top;

      launchRocket(
        Math.max(20, Math.min(width - 20, targetX)),
        Math.max(20, Math.min(height * 0.85, targetY)),
      );
    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointerdown", handleClick);

    animationId = requestAnimationFrame(animate);

    return () => {
      clearTimeout(automaticTimer);
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointerdown", handleClick);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />
  );
}

export default Fireworks;
