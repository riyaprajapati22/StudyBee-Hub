export default function FloatingWhatsApp() {
    return (
      <a
        href="https://wa.me/919602004099"
        target="_blank"
        rel="noopener noreferrer"
        className="
          fixed
          bottom-6
          right-6
          z-50
          bg-green-500
          hover:bg-green-600
          text-white
          w-16
          h-16
          rounded-full
          flex
          items-center
          justify-center
          shadow-2xl
          text-3xl
          hover:scale-110
          transition-all
          duration-300
        "
      >
        💬
      </a>
    );
  }